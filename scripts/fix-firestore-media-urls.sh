#!/usr/bin/env bash
# ==============================================================================
# Normaliza URLs de media no Cloud Firestore (HTTP -> HTTPS, // -> /, .co.ao -> .com)
# e identifica URLs quebrados de localhost.
#
# Seguro por defeito: executa em modo --dry-run (somente leitura) se --apply não for passado.
# Antes de aplicar alterações, grava backup JSON completo dos documentos modificados.
#
# Uso no Google Cloud Shell:
#   chmod +x fix-firestore-media-urls.sh
#   ./fix-firestore-media-urls.sh acsa-458213                 # DRY-RUN (apenas pré-visualiza)
#   ./fix-firestore-media-urls.sh acsa-458213 --apply         # APLICA + gera backup JSON
#   ./fix-firestore-media-urls.sh acsa-458213 --apply --replace-localhost="https://angolacables.com/img/telcables/svg/v2/telcables-africasul.svg"
# ==============================================================================
set -euo pipefail

PROJECT_ID=""
DATABASE_ID="(default)"
APPLY_MODE="0"
REPLACE_LOCALHOST=""

for arg in "$@"; do
  case "$arg" in
    --apply)
      APPLY_MODE="1"
      ;;
    --dry-run)
      APPLY_MODE="0"
      ;;
    --database=*)
      DATABASE_ID="${arg#*=}"
      ;;
    --replace-localhost=*)
      REPLACE_LOCALHOST="${arg#*=}"
      ;;
    *)
      if [[ -z "${PROJECT_ID}" ]]; then
        PROJECT_ID="$arg"
      fi
      ;;
  esac
done

if [[ -z "${PROJECT_ID}" ]]; then
  PROJECT_ID="$(gcloud config get-value project 2>/dev/null || true)"
fi

if [[ -z "${PROJECT_ID}" || "${PROJECT_ID}" == "(unset)" ]]; then
  echo "Erro: PROJECT_ID não definido. Usa: $0 acsa-458213 [--apply]"
  exit 1
fi

ACCESS_TOKEN="$(gcloud auth print-access-token)"
export PROJECT_ID DATABASE_ID ACCESS_TOKEN APPLY_MODE REPLACE_LOCALHOST

python3 - <<'PYEOF'
import datetime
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
APPLY_MODE = os.environ["APPLY_MODE"] == "1"
REPLACE_LOCALHOST = os.environ.get("REPLACE_LOCALHOST", "").strip()

BASE_URL = (
    f"https://firestore.googleapis.com/v1/projects/"
    f"{urllib.parse.quote(PROJECT_ID, safe='')}/databases/"
    f"{urllib.parse.quote(DATABASE_ID, safe='')}/documents"
)

HEADERS = {
    "Authorization": f"Bearer {ACCESS_TOKEN}",
    "Accept": "application/json",
}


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
        print(f"Erro HTTP {exc.code} em {method} {url}: {err_body}", file=sys.stderr)
        raise


def list_collection_ids(parent=""):
    url = f"{BASE_URL}/{parent}:listCollectionIds" if parent else f"{BASE_URL}:listCollectionIds"
    ids, token = [], None
    while True:
        body = {"pageSize": 200}
        if token:
            body["pageToken"] = token
        res = api_request(url, "POST", body)
        ids.extend(res.get("collectionIds", []))
        token = res.get("nextPageToken")
        if not token:
            break
    return ids


def list_documents(col_path):
    docs, token = [], None
    enc = "/".join(urllib.parse.quote(s, safe="") for s in col_path.split("/"))
    while True:
        qs = "?pageSize=200" + (f"&pageToken={urllib.parse.quote(token, safe='')}" if token else "")
        res = api_request(f"{BASE_URL}/{enc}{qs}")
        docs.extend(res.get("documents", []))
        token = res.get("nextPageToken")
        if not token:
            break
    return docs


def normalize_string(val, doc_ref, field_path, localhost_hits):
    if not isinstance(val, str) or not val:
        return val, []

    orig = val
    out = val
    reasons = []

    # 1. Mixed-content HTTP -> HTTPS para domínios próprios
    new_out = re.sub(r"http://(pages\.angolacables\.com|marketing\.host2africa\.com)/", r"https://\1/", out, flags=re.IGNORECASE)
    if new_out != out:
        reasons.append("http->https")
        out = new_out

    # 2. Barras duplas em marketing.host2africa.com//...
    new_out = re.sub(r"(https://marketing\.host2africa\.com)/{2,}", r"\1/", out, flags=re.IGNORECASE)
    if new_out != out:
        reasons.append("double-slash")
        out = new_out

    # 3. Domínio legado .co.ao/img/servicos/dia.jpeg -> .com/img/servicos/dia.webp
    new_out = re.sub(
        r"https?://angolacables\.co\.ao/img/servicos/dia\.jpeg",
        "https://angolacables.com/img/servicos/dia.webp",
        out,
        flags=re.IGNORECASE,
    )
    if new_out != out:
        reasons.append("legacy-co-ao->com-webp")
        out = new_out

    # 4. Detectar (e opcionalmente substituir) localhost:4200
    if re.search(r"https?://localhost(?::\d+)?/", out, flags=re.IGNORECASE):
        localhost_hits.append((doc_ref, field_path, out))
        if REPLACE_LOCALHOST:
            new_out = re.sub(r"https?://localhost(?::\d+)?/[^\s\"'<>()]+", REPLACE_LOCALHOST, out, flags=re.IGNORECASE)
            if new_out != out:
                reasons.append("localhost->replaced")
                out = new_out

    return out, (reasons if out != orig else [])


def transform_value(v, doc_ref, field_path, localhost_hits, diffs):
    if not isinstance(v, dict):
        return v, False

    if "stringValue" in v:
        new_str, reasons = normalize_string(v["stringValue"], doc_ref, field_path, localhost_hits)
        if reasons:
            diffs.append({
                "field": field_path,
                "reasons": reasons,
                "before": v["stringValue"][:160],
                "after": new_str[:160],
            })
            return {"stringValue": new_str}, True
        return v, False

    if "arrayValue" in v:
        changed = False
        new_vals = []
        for idx, item in enumerate(v["arrayValue"].get("values", [])):
            nv, ch = transform_value(item, doc_ref, f"{field_path}[{idx}]", localhost_hits, diffs)
            changed = changed or ch
            new_vals.append(nv)
        if changed:
            return {"arrayValue": {"values": new_vals}}, True
        return v, False

    if "mapValue" in v:
        changed = False
        new_fields = {}
        for k, sub in v["mapValue"].get("fields", {}).items():
            nv, ch = transform_value(sub, doc_ref, f"{field_path}.{k}", localhost_hits, diffs)
            changed = changed or ch
            new_fields[k] = nv
        if changed:
            return {"mapValue": {"fields": new_fields}}, True
        return v, False

    return v, False


def patch_document(rel_doc_path, updated_top_fields):
    enc_path = "/".join(urllib.parse.quote(seg, safe="") for seg in rel_doc_path.split("/"))
    mask = "&".join(f"updateMask.fieldPaths={urllib.parse.quote(k, safe='')}" for k in updated_top_fields.keys())
    url = f"{BASE_URL}/{enc_path}?{mask}"
    return api_request(url, method="PATCH", body={"fields": updated_top_fields})


plans = []
localhost_hits = []
docs_scanned = 0


def scan(col_path):
    global docs_scanned
    docs = list_documents(col_path)
    for doc in docs:
        docs_scanned += 1
        full_name = doc.get("name", "")
        rel_doc_path = full_name.split("/documents/", 1)[-1] if "/documents/" in full_name else full_name
        fields = doc.get("fields", {})

        updated_top_fields = {}
        diffs = []
        for top_key, top_val in fields.items():
            nv, ch = transform_value(top_val, rel_doc_path, top_key, localhost_hits, diffs)
            if ch:
                updated_top_fields[top_key] = nv

        if updated_top_fields:
            plans.append({
                "docPath": rel_doc_path,
                "originalDoc": doc,
                "updatedFields": updated_top_fields,
                "diffs": diffs,
            })

        try:
            for sub in list_collection_ids(rel_doc_path):
                scan(f"{rel_doc_path}/{sub}")
        except Exception:
            pass


print(f"Modo: {'APLICAR ALTERAÇÕES (--apply)' if APPLY_MODE else 'DRY-RUN (somente leitura)'}")
print(f"A analisar Firestore de {PROJECT_ID} ({DATABASE_ID})...\n")

for col in list_collection_ids():
    scan(col)

print(f"Documentos analisados : {docs_scanned}")
print(f"Documentos a atualizar: {len(plans)}")
print(f"Ocorrências localhost : {len(localhost_hits)}\n")

if localhost_hits:
    print("=== AVISO: URLs LOCALHOST ENCONTRADOS ===")
    for doc_ref, fpath, val in localhost_hits:
        print(f"  [{doc_ref}] campo '{fpath}' -> {val}")
    if not REPLACE_LOCALHOST:
        print("  (Para substituir automaticamente, passa --replace-localhost=\"https://...\")\n")

if plans:
    print("=== ALTERAÇÕES DETECTADAS ===")
    for p in plans:
        print(f"\n• {p['docPath']}")
        for d in p["diffs"]:
            print(f"    campo  : {d['field']} ({', '.join(d['reasons'])})")
            print(f"    antes  : {d['before']}")
            print(f"    depois : {d['after']}")

if APPLY_MODE and plans:
    ts = datetime.datetime.now(datetime.timezone.utc).strftime("%Y%m%d-%H%M%S")
    backup_file = f"firestore-url-fix-backup-{ts}.json"
    with open(backup_file, "w", encoding="utf-8") as bf:
        json.dump([p["originalDoc"] for p in plans], bf, indent=2, ensure_ascii=False)
    print(f"\nBackup guardado em: {backup_file}")

    patched = 0
    for p in plans:
        patch_document(p["docPath"], p["updatedFields"])
        patched += 1
    print(f"SUCESSO: {patched} documentos atualizados no Firestore.")
elif not APPLY_MODE and plans:
    print("\nNenhuma alteração foi gravada (DRY-RUN).")
    print(f"Para aplicar, corre: ./fix-firestore-media-urls.sh {PROJECT_ID} --apply")
else:
    print("\nNada a corrigir — todos os URLs já estão normalizados.")
PYEOF
