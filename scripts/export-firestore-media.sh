#!/usr/bin/env bash
# ==============================================================================
# Exporta todos os URLs e caminhos de imagens usados no Cloud Firestore
# Executável directamente no Google Cloud Shell (sem instalar dependências).
#
# Uso no Google Cloud Shell:
#   chmod +x export-firestore-media.sh
#   ./export-firestore-media.sh                     # usa o projecto activo no gcloud
#   ./export-firestore-media.sh MEU-PROJECT-ID      # especifica o projecto GCP
#   ./export-firestore-media.sh MEU-PROJECT-ID "(default)"
#
# Saídas geradas:
#   - firestore-urls.txt                 (lista limpa para usar em audit-unused-media.js)
#   - firestore-urls-by-collection.json  (mapeamento por colecção e documento)
#
# Depois de descarregar firestore-urls.txt para a raiz do projecto local, corre:
#   node scripts/audit-unused-media.js --used-urls=firestore-urls.txt
# ==============================================================================
set -euo pipefail

PROJECT_ID="${1:-$(gcloud config get-value project 2>/dev/null || true)}"
DATABASE_ID="${2:-(default)}"
OUT_TXT="${3:-firestore-urls.txt}"
OUT_JSON="${4:-firestore-urls-by-collection.json}"

if [[ -z "${PROJECT_ID}" || "${PROJECT_ID}" == "(unset)" ]]; then
  echo "Erro: PROJECT_ID não definido."
  echo "Define com: gcloud config set project SEU_PROJECT_ID"
  echo "Ou passa como argumento: $0 SEU_PROJECT_ID"
  exit 1
fi

echo "Projecto GCP : ${PROJECT_ID}"
echo "Base de dados: ${DATABASE_ID}"
echo "A obter token de acesso via gcloud..."

ACCESS_TOKEN="$(gcloud auth print-access-token)"
if [[ -z "${ACCESS_TOKEN}" ]]; then
  echo "Erro: não foi possível obter token. Corre 'gcloud auth login' primeiro."
  exit 1
fi

export PROJECT_ID DATABASE_ID ACCESS_TOKEN OUT_TXT OUT_JSON

python3 - <<'PYEOF'
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request

PROJECT_ID = os.environ["PROJECT_ID"]
DATABASE_ID = os.environ["DATABASE_ID"]
ACCESS_TOKEN = os.environ["ACCESS_TOKEN"]
OUT_TXT = os.environ["OUT_TXT"]
OUT_JSON = os.environ["OUT_JSON"]

BASE_URL = (
    f"https://firestore.googleapis.com/v1/projects/"
    f"{urllib.parse.quote(PROJECT_ID, safe='')}/databases/"
    f"{urllib.parse.quote(DATABASE_ID, safe='')}/documents"
)

HEADERS = {
    "Authorization": f"Bearer {ACCESS_TOKEN}",
    "Accept": "application/json",
}

IMG_EXT_RE = r"(?:png|jpe?g|webp|avif|gif|svg|ico|bmp|tiff|mp4|webm|pdf)"

# Padrões que capturam URLs completos, caminhos relativos (/img/..., img/..., /media/...) e <img src="...">
PATTERNS = [
    re.compile(r"""<img\b[^>]*\bsrc\s*=\s*["']([^"']+)["']""", re.IGNORECASE),
    re.compile(r"""url\(\s*["']?([^"')]+)["']?\s*\)""", re.IGNORECASE),
    re.compile(rf"""https?://[^\s"'<>()]+?\.{IMG_EXT_RE}(?:\?[^\s"'<>()]*)?""", re.IGNORECASE),
    re.compile(r"""https?://firebasestorage\.googleapis\.com/[^\s"'<>()]+""", re.IGNORECASE),
    re.compile(r"""https?://storage\.googleapis\.com/[^\s"'<>()]+""", re.IGNORECASE),
    re.compile(rf"""(?:^|[\s"'(=])((?:/?(?:img|media|assets|docs|uploads)/)[^\s"'<>()]+)""", re.IGNORECASE),
]

IMAGE_FIELD_HINTS = (
    "image", "img", "cover", "logo", "banner", "photo", "avatar",
    "thumb", "icon", "poster", "media", "background", "bg", "slide", "picture",
)


def api_request(url, method="GET", body=None):
    data = json.dumps(body).encode("utf-8") if body is not None else None
    headers = dict(HEADERS)
    if data is not None:
        headers["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        err_body = exc.read().decode("utf-8", errors="replace")
        print(f"Erro HTTP {exc.code} em {url}: {err_body}", file=sys.stderr)
        raise


def list_collection_ids(parent_doc_path=""):
    url = f"{BASE_URL}/{parent_doc_path}:listCollectionIds" if parent_doc_path else f"{BASE_URL}:listCollectionIds"
    ids = []
    page_token = None
    while True:
        payload = {"pageSize": 200}
        if page_token:
            payload["pageToken"] = page_token
        res = api_request(url, method="POST", body=payload)
        ids.extend(res.get("collectionIds", []))
        page_token = res.get("nextPageToken")
        if not page_token:
            break
    return ids


def list_documents(collection_path):
    docs = []
    page_token = None
    encoded = "/".join(urllib.parse.quote(seg, safe="") for seg in collection_path.split("/"))
    while True:
        qs = "?pageSize=200" + (f"&pageToken={urllib.parse.quote(page_token, safe='')}" if page_token else "")
        res = api_request(f"{BASE_URL}/{encoded}{qs}", method="GET")
        docs.extend(res.get("documents", []))
        page_token = res.get("nextPageToken")
        if not page_token:
            break
    return docs


def extract_from_string(val, field_name=""):
    found = set()
    if not isinstance(val, str):
        return found
    s = val.strip()
    if not s:
        return found

    for pat in PATTERNS:
        for m in pat.finditer(s):
            candidate = (m.group(1) if m.lastindex else m.group(0)).strip().rstrip(".,;)")
            if candidate and not candidate.startswith("data:"):
                found.add(candidate)

    # Se o nome do campo sugere imagem e o valor parece URL ou caminho relativo, guarda também
    lname = field_name.lower()
    if any(h in lname for h in IMAGE_FIELD_HINTS):
        if (s.startswith("http://") or s.startswith("https://") or "/" in s) and " " not in s and not s.startswith("data:"):
            found.add(s)

    return found


def walk_firestore_value(v, field_name=""):
    found = set()
    if not isinstance(v, dict):
        return found
    if "stringValue" in v:
        found.update(extract_from_string(v["stringValue"], field_name))
    elif "arrayValue" in v:
        for item in v["arrayValue"].get("values", []):
            found.update(walk_firestore_value(item, field_name))
    elif "mapValue" in v:
        for k, sub in v["mapValue"].get("fields", {}).items():
            found.update(walk_firestore_value(sub, k))
    return found


all_urls = set()
by_collection = {}
collections_scanned = 0
docs_scanned = 0


def scan_collection(collection_path):
    global collections_scanned, docs_scanned
    collections_scanned += 1
    docs = list_documents(collection_path)
    print(f"  [{collection_path}] {len(docs)} documentos")

    for doc in docs:
        docs_scanned += 1
        full_name = doc.get("name", "")
        rel_doc_path = full_name.split("/documents/", 1)[-1] if "/documents/" in full_name else full_name
        doc_id = rel_doc_path.split("/")[-1]

        doc_urls = set()
        for field_key, field_val in doc.get("fields", {}).items():
            doc_urls.update(walk_firestore_value(field_val, field_key))

        if doc_urls:
            all_urls.update(doc_urls)
            by_collection.setdefault(collection_path, {})[doc_id] = sorted(doc_urls)

        # Verifica subcolecções recursivamente
        try:
            sub_cols = list_collection_ids(rel_doc_path)
            for sub in sub_cols:
                scan_collection(f"{rel_doc_path}/{sub}")
        except Exception:
            pass


print("A listar colecções raiz do Firestore...")
root_collections = list_collection_ids()
if not root_collections:
    print("Aviso: nenhuma colecção raiz encontrada (verifica PROJECT_ID / permissões IAM).")
else:
    for col in root_collections:
        scan_collection(col)

sorted_urls = sorted(all_urls)
with open(OUT_TXT, "w", encoding="utf-8") as f:
    for u in sorted_urls:
        f.write(u + "\n")

report = {
    "projectId": PROJECT_ID,
    "databaseId": DATABASE_ID,
    "collectionsScanned": collections_scanned,
    "documentsScanned": docs_scanned,
    "uniqueMediaReferences": len(sorted_urls),
    "byCollection": by_collection,
}
with open(OUT_JSON, "w", encoding="utf-8") as f:
    json.dump(report, f, indent=2, ensure_ascii=False)

print("\n=== EXPORTAÇÃO CONCLUÍDA ===")
print(f"Colecções analisadas : {collections_scanned}")
print(f"Documentos analisados: {docs_scanned}")
print(f"Referências únicas   : {len(sorted_urls)}")
print(f"Lista gerada         : {OUT_TXT}")
print(f"Relatório detalhado  : {OUT_JSON}")
print(f"\nPróximo passo no projecto local:")
print(f"  node scripts/audit-unused-media.js --used-urls={OUT_TXT}")
PYEOF
