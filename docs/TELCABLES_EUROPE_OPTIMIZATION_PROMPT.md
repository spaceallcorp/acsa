# Prompt de Optimização em 4 Fases — Portais TelCables Europe

Copie e cole o bloco abaixo no repositório do site **TelCables Europe** que pretende optimizar:

```markdown
Executa um plano completo de optimização técnica, SEO, performance (Core Web Vitals), UX/acessibilidade, gestão de media e governança neste projecto da **TelCables Europe**, estruturado em **4 fases incrementais**.

Antes de alterar código, faz um diagnóstico rápido da arquitectura actual (Angular/stack, `angular.json`, `index.html`, rotas, serviços de SEO/i18n/Firebase, pasta `public/` e `.htaccess`), apresenta os números de linha de base (warnings de build, tamanho de `public/`, ficheiros > 300 KB, problemas de headings/SEO) e executa fase a fase, validando o build sem erros nem avisos ao final de cada fase.

---

## FASE 1 — Build Limpo, LCP & Core Web Vitals (Performance & Bundle)

1. **Zero avisos no build de produção:**
   - Corrigir regras CSS inválidas (ex.: `@import` fora do topo em `src/styles.css`), remover imports não usados em componentes standalone e calibrar budgets CSS (`anyComponentStyle`) de forma realista em `angular.json`.
2. **Zero CDNs externos bloqueantes:**
   - Servir frameworks UI (ex.: UIkit) localmente a partir de `node_modules` (CSS no `angular.json` antes de `styles.css` para *critical CSS inlining*, JS copiado para `/vendor/` e carregado com `defer` no `index.html`).
   - Remover quaisquer CDNs externos (`cdn.jsdelivr.net`, `unpkg.com`) e scripts/bibliotecas não utilizados (ex.: Leaflet, Dialogflow ou widgets obsoletos).
3. **Optimização directa do LCP na rota inicial (`/`):**
   - Carregar o componente da homepage de forma síncrona (`component: ...` em `app.routes.ts`) para eliminar round-trips de chunks lazy antes da pintura do hero.
   - Nunca colocar overlays opacos/loaders sobre o primeiro slide (`idx === 0`) do hero.
   - Garantir que o hero (homepage e páginas comerciais/categorias) usa `<img>` com `object-fit: cover`, `fetchpriority="high"`, `decoding="sync"` e `srcset`/`sizes="100vw"` (nunca CSS `background-image`).
   - Envolver todas as secções abaixo da dobra da homepage em blocos `@defer (on viewport; on idle)` com *skeletons* de altura reservada (zero CLS).
4. **Eliminação de cascatas no arranque & redução do bundle inicial:**
   - Pré-carregar o ficheiro i18n por defeito em paralelo no `index.html` (`window.__tcDefaultI18n`) e consumi-lo num `TranslateLoader` dedicado.
   - Fazer lazy-loading dinâmico de `firebase/auth` (`import('firebase/auth')`) e do `AuthGuard` (`lazyAuthGuard`) para manter o SDK de autenticação fora do bundle inicial das páginas públicas.
   - Manter o *stub* do **Google Consent Mode v2** (`denied` por defeito) no `<head>`, mas injectar `gtag.js` apenas após `window.load` / `requestIdleCallback`.

---

## FASE 2 — SEO Técnico, Semântica, Pré-renderização (SSG) & UX/Acessibilidade

1. **Hierarquia de Headings (`<h1>`–`<h6>`) rigorosa:**
   - Exactamente **1 `<h1>`** por página (na homepage, usar `<h1 class="sr-only">` dentro de `<main id="main-content">` se o hero for visual/slider).
   - **Zero saltos de nível** (`h1 → h2 → h3`).
   - **Zero headings** em elementos de UI globais (menus, mega-menus, drawers e banners de cookies devem usar `<p>` ou `<span>`).
   - *Eyebrows/kickers* acima de `<h1>` devem usar `<p>` ou `<span>`, nunca `<h4>`.
2. **Títulos (`<title>`), Metadados & Dados Estruturados (JSON-LD):**
   - Centralizar `<title>`, `meta description`, `canonical`, Open Graph (`1200×630`), Twitter Card e JSON-LD no `SeoService`.
   - Padronizar todos os títulos com o separador `| TelCables Europe` (42–60 caracteres; máximo 65 caracteres).
   - Enriquecer o JSON-LD com `Organization` (`sameAs` + `contactPoint`), `WebSite`, `WebPage`/`Service`/`Product`/`Article` (`author` + `datePublished`) e `BreadcrumbList` em todas as rotas internas.
   - Aplicar `noindex: true` a páginas administrativas, políticas internas, templates vazios, registos inexistentes e rota wildcard `**` com uma página 404 real (`NotFoundComponent`) — zero *soft-404*.
3. **Pré-renderização estática (SSG) + `sitemap.xml` + `robots.txt`:**
   - Criar fonte única de rotas públicas canónicas em `scripts/seo.routes.js` e gerador em `scripts/prerender.js` ligado ao `postbuild` de `npm run build`.
   - Injectar bloco SEO no topo do `<head>` (marcadores `<!-- SEO:START/END -->`) e `<link rel="preload" as="image">` **apenas na rota correspondente** (removendo o preload do hero da homepage nas restantes rotas).
4. **UX, Acessibilidade & Refactoring de Políticas/UI:**
   - Adicionar *skip-link* (`Saltar para o conteúdo principal`) ligado a `<main id="main-content">`, `theme-color` escuro, `app-root:empty` escuro (zero flash branco) e `<noscript>`.
   - Substituir quaisquer textos *Lorem ipsum* ou sidebars vazias por ligações internas úteis.
   - Unificar páginas de políticas e criar/rever **Termos e Condições** com um layout editorial partilhado (`<app-policy-layout>` com sidebar *sticky* numerada + `@media print`).
   - Garantir que títulos de hero usam `text-wrap: balance` (sem `<br />` forçados) e *tab switchers* flutuantes têm fundo sólido opaco.
   - **Regra estrita de UI — Zero `border-left` decorativos (padrão típico de código gerado por IA):** remover e proibir faixas laterais (`border-left: 2px/3px/4px solid ...`) em *callouts*, cartões, alertas, *toasts*, cabeçalhos e itens activos de navegação; usar bordas uniformes subtis (`border: 1px solid ...`), contraste de superfície e hierarquia tipográfica (só é aceitável `border-left` estrutural de `1px` em separadores de colunas/drawers ou citações `<blockquote>`).

---

## FASE 3 — Optimização de Media, Imagens & Cache HTTP (`.htaccess`)

1. **Formatos, Pesos & Responsividade de Imagens:**
   - Converter imagens raster pesadas (PNG/JPG) para **WebP** (ou AVIF), eliminando ficheiros `> 300 KB` em `public/`.
   - Gerar variantes responsivas (`800w`, `1280w`, `1920w`) para imagens *hero* de alto impacto.
   - Criar/optimizar imagem Open Graph dedicada `1200×630` em JPEG progressivo (`~60 KB`).
   - Limpar metadados `<metadata>` / `<i:pgf>` (Adobe Illustrator) de todos os SVGs.
2. **Boas práticas em todas as tags `<img>`:**
   - Auditar 100% dos templates: garantir `alt` adequado (`alt=""` se decorativa), `decoding="async"`, e `loading="lazy"` + `width`/`height` intrínsecos em todas as imagens abaixo da dobra.
3. **Scripts de manutenção automatizada:**
   - Criar `scripts/optimize-media.js` (`npm run media:optimize`) para limpar metadados de SVGs e sinalizar ficheiros `> 300 KB` ou fora de *kebab-case*.
   - Criar `scripts/audit-unused-media.js` (`npm run media:audit`) para detectar media potencialmente órfã em `public/`, aceitando `--used-urls=firestore-urls.txt`.
4. **Apache / `.htaccess` de alta performance e SEO:**
   - Forçar HTTPS, domínio canónico (sem `www` ou conforme padrão do site), normalização de trailing slash, `410 Gone` para URLs WordPress legadas (`wp-admin`, `wp-content`, `*.php`, `?p=...`), servir `index.html` pré-renderizados em 200 OK e devolver 404 real para rotas desconhecidas.
   - Configurar MIME types modernos (`webp`, `avif`, `webmanifest`, `woff2`), compressão **Brotli** (`mod_brotli`) e **Gzip** (`mod_deflate`), headers de segurança (`X-Content-Type-Options: nosniff`, `Referrer-Policy`) e `Cache-Control`:
     - JS/CSS/fontes com hash: `public, max-age=31536000, immutable`
     - Imagens: `public, max-age=2592000, stale-while-revalidate=86400`
     - HTML/JSON/XML/manifest: `public, max-age=0, must-revalidate`

---

## FASE 4 — Auditoria de Firestore, Limpeza Segura de Órfãos, `AGENTS.md` & Validação Final

1. **Integração segura com Firestore (via Google Cloud Shell):**
   - Criar `scripts/export-firestore-media.sh` para correr no Cloud Shell e exportar todos os URLs de media referenciados nas colecções do Firestore para `firestore-urls.txt`.
   - Pausar para eu fornecer o `firestore-urls.txt` (ou executar o cruzamento quando disponível) e então correr `node scripts/audit-unused-media.js --used-urls=firestore-urls.txt` para remover em segurança apenas os ficheiros comprovadamente órfãos em `public/`.
   - Criar `scripts/fix-firestore-media-urls.sh` (`--dry-run` por defeito e `--apply` com backup JSON automático) para normalizar no Firestore URLs `http://`, barras duplas `//`, `localhost` ou extensões/caminhos legados.
2. **Documentação & Governança (`AGENTS.md`):**
   - Criar ou actualizar `AGENTS.md` na raiz do projecto documentando a arquitectura, regras de LCP/SEO/headings, política de media e cache, regra anti-`border-left` decorativo, convenções de copy/ortografia (português pré-AO90 nas versões PT e alinhamento institucional TelCables Europe / Angola Cables), comandos de validação e registo das optimizações aplicadas.
3. **Validação Final & Relatório:**
   - Correr `npm run build`, `npm run media:optimize` e `npm run media:audit` garantindo **0 erros** e **0 avisos**.
   - Apresentar um resumo objectivo antes/depois (tamanho de `public/`, redução de SVGs/imagens, nº de ficheiros `> 300 KB`, nº de rotas pré-renderizadas, estado do bundle inicial e próximos passos para deploy).

**Importante:** Não faças `git commit` nem `git push` automaticamente; aguarda confirmação minha no fim de cada marco ou na revisão final. Começa agora pelo diagnóstico inicial e execução da **Fase 1**.
```
