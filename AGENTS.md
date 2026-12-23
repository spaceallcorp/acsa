# Instruções do Projecto — Angola Cables Portal (`acsa`)

Guia técnico e convenções obrigatórias para desenvolvimento, SEO, performance, gestão de media e deploy do portal [angolacables.com](https://angolacables.com).

---

## 1. Arquitectura & Performance (Core Web Vitals)

- **Stack:** Angular 19 (standalone components, `ChangeDetectionStrategy.OnPush`, `@defer`), Firebase (Firestore + Auth lazy-loaded), UIkit 3.23.1 local (`node_modules/uikit`).
- **UIkit local (sem CDN externo):**
  - CSS em `angular.json` (`node_modules/uikit/dist/css/uikit.min.css` antes de `src/styles.css`), permitindo *critical CSS inlining* não-bloqueante em produção.
  - JS copiado para `/vendor/uikit/` via `angular.json` assets e carregado com `defer` no `src/index.html`. Nunca reintroduzir CDNs externos (`cdn.jsdelivr.net`, `unpkg.com`).
- **Rota inicial (`/`) e LCP:**
  - `InicioComponent` é carregado de forma síncrona (`component: InicioComponent`) em `src/app/app.routes.ts` para eliminar round-trips de chunks lazy antes da pintura do hero (`img.sl-map-img`).
  - Todas as secções abaixo da dobra em `inicio.component.html` (incluindo `<app-servicos>`) devem permanecer em blocos `@defer (on viewport; on idle)` com skeletons de altura reservada.
  - O `pt.json` é pré-carregado em paralelo no `src/index.html` (`window.__acPtI18n`) e consumido pelo `PreloadedTranslateLoader` em `src/app/app.config.ts`.
  - Nunca colocar overlays opacos (ex.: `.sl-loader`) sobre o slide 0 (`idx === 0`) do hero.
- **Lazy-loading de `firebase/auth`:**
  - `AuthService` (`src/app/services/auth.service.ts`) importa `firebase/auth` dinamicamente (`import('firebase/auth')`) apenas quando necessário (`/login`, `/dashboard`).
  - `app.routes.ts` usa `lazyAuthGuard` (importação dinâmica de `AuthGuard`) para manter o SDK de autenticação fora do bundle inicial das páginas públicas.
- **Google Analytics & Consent Mode v2:**
  - O *stub* do Consent Mode v2 permanece no `<head>` (`denied` por defeito), enquanto `gtag.js` é injectado após `window.load` / `requestIdleCallback` para não competir com o LCP.
- **Budgets CSS:** `anyComponentStyle` configurado em `angular.json` para `16kB` warning / `24kB` error.

---

## 2. SEO, Headings & Pré-renderização (SSG)

- **Hierarquia de Headings (`<h1>`–`<h6>`):**
  - Exactamente **1 `<h1>`** por página (na homepage `/`, `<h1 class="ac-sr-only">` dentro de `<main id="main-content">`).
  - **Zero saltos de nível** (`h1 → h2 → h3`) e **zero headings em elementos de UI globais** (o dropdown do menu e o banner de cookies usam `<p>`, nunca `<h2>`/`<h4>`).
  - *Eyebrows/kickers* acima de `<h1>` devem usar `<p>` ou `<span>` (ex.: `<p class="uk-h4">`), nunca `<h4>`.
- **Document Titles (`<title>`) & `SeoService`:**
  - Padronizar todos os títulos com o separador `| Angola Cables` e comprimento ideal de **42–60 caracteres** (máximo 65 caracteres via `SeoService.formatTitle()`).
  - Centralizar atualizações de `<title>`, `meta description`, `canonical`, Open Graph, Twitter (`@angola_cables`) e JSON-LD exclusivamente no `SeoService` (`src/app/services/seo.service.ts`).
  - Páginas administrativas, políticas internas, `/artigo` (template), registos não encontrados e rota wildcard `**` (`NotFoundComponent`) devem usar `noindex: true` (evitar *soft-404*).
- **Dados Estruturados (JSON-LD):**
  - Mantidos sincronizados entre `SeoService` (runtime) e `scripts/prerender.js` (SSG): `Organization` (`sameAs` + `contactPoint`), `WebSite`, `WebPage`/`Service`/`Product`/`Article` (`author` + `datePublished`) e `BreadcrumbList` em todas as rotas internas.
- **Pré-renderização & Sitemap:**
  - Fonte única das **38 rotas públicas canónicas:** `scripts/seo.routes.js`.
  - `npm run build` executa automaticamente `postbuild` (`node scripts/prerender.js`), gerando os 38 `index.html` estáticos, `sitemap.xml` e `robots.txt` em `dist/part/browser/` e `public/`.
  - `scripts/prerender.js` injeta o bloco SEO no topo do `<head>` (marcadores `<!-- SEO:START/END -->`) e aplica `<link rel="preload" as="image">` **apenas na rota correspondente** (homepage e categorias comerciais), removendo o preload do mapa nas restantes rotas.

---

## 3. Media, Imagens & Cache HTTP

- **Formatos & Dimensões:**
  - Preferir **WebP** (ou AVIF) para todas as imagens raster; usar `1200×630` JPEG progressivo para `public/img/og-angolacables.jpg`.
  - Nunca fazer commit de SVGs com `<metadata>` / `<i:pgf>` do Adobe Illustrator nem imagens `> 300 KB` em `public/`.
  - Hero banners de páginas comerciais (`category-showcase`, `product-detail`) devem usar `<img>` com `object-fit: cover`, `fetchpriority="high"`, `decoding="sync"` e `srcset`/`sizes="100vw"` (não CSS `background-image`).
  - Todas as tags `<img>` devem ter `alt` adequado (ou `alt=""` se decorativa), `decoding="async"` e, para imagens *below-the-fold*, `loading="lazy"` + dimensões intrínsecas (`width`/`height`) para evitar CLS.
- **Scripts de Manutenção de Media:**
  - `npm run media:optimize` (`scripts/optimize-media.js`) — limpa metadados de SVGs e alerta sobre ficheiros `> 300 KB` ou fora do padrão *kebab-case*.
  - `npm run media:audit` (`scripts/audit-unused-media.js`) — detecta media potencialmente órfã em `public/` (suporta `--used-urls=firestore-urls.txt`).
  - `scripts/export-firestore-media.sh` — script para Google Cloud Shell que exporta todos os URLs de media usados no Firestore.
  - `scripts/fix-firestore-media-urls.sh` — script para Google Cloud Shell (`--dry-run` por defeito, `--apply` com backup JSON) para normalizar URLs HTTP/dupla barra/legados no Firestore.
- **Cache & Compressão (`public/.htaccess`):**
  - JS/CSS/fontes com hash: `public, max-age=31536000, immutable`.
  - Imagens (`webp`, `avif`, `png`, `jpg`, `svg`, `ico`): `public, max-age=2592000, stale-while-revalidate=86400`.
  - HTML/JSON/XML/manifest: `public, max-age=0, must-revalidate`.
  - Gzip (`mod_deflate`), Brotli (`mod_brotli`), MIME types modernos (`webp`, `avif`, `webmanifest`, `woff2`), `X-Content-Type-Options: nosniff` e `Referrer-Policy`.

---

## 4. UX, Acessibilidade & Copy

- **Ortografia & Conteúdo:** adoptar ortografia portuguesa pré-AO90 (ex.: *infra-estrutura*, *directa*, *óptica*, *protecção*, *actividade*) e não incluir menções a "Tier III".
- **Acessibilidade:** manter o link `Saltar para o conteúdo principal` (`.ac-skip-link`) em `app.component.html` ligado a `<main id="main-content">`, `theme-color: #02071a`, `app-root:empty` escuro (zero flash branco) e `<noscript>` em `src/index.html`.
- **UI:**
  - Manter `.cs-hero-title` sem `<br />` forçado (`text-wrap: balance`) e `.cs-tabs` com fundo sólido opaco (`#050b22`).
  - **Sem `border-left` decorativo (padrão típico de código gerado por IA):** não usar faixas laterais de destaque (`border-left: 2px/3px/4px solid ...`) em *callouts*, cartões, alertas, *toasts*, cabeçalhos ou itens activos de navegação. Preferir bordas uniformes subtis (`border: 1px solid ...`), contraste de superfície, espaçamento e hierarquia tipográfica. Só é aceitável `border-left` estrutural de `1px` em separadores de colunas/drawers ou em citações editoriais (`<blockquote>`).

---

## 5. Build, Validação & Deploy

```bash
# Build de produção + pré-renderização das 38 rotas + sitemap/robots
npm run build

# Auditoria e otimização de media antes de commits com novos assets
npm run media:optimize
npm run media:audit
```

- **Deploy automático (CI/CD):** fazer push para a branch `mvp` dispara `.github/workflows/main.yml`, que injeta os segredos de ambiente, executa `npm ci` + `npm run build -- --configuration production`, valida os outputs de SEO e publica `dist/part/browser` via `scripts/deploy-webdav.py`.
- **Segurança:** nunca fazer commit de `.env*` nem `src/environments/environment.prod.ts`.

---

## 6. Registo de Otimizações Aplicadas (Dezembro 2026)

- **Build & UI:** resolvidos todos os warnings (`invalid-@import`, `RouterLink` não usado, budgets CSS `16kB/24kB`), corrigida quebra de linha em `/cloud` (`category-showcase`) e tornado opaco o tab switcher `.cs-tabs` (`#050b22`).
- **LCP & Bundle:** removidos overlay `.sl-loader` do slide 0, CDN externo do UIkit e scripts não usados (Leaflet/Dialogflow); implementados preload responsivo por rota, pré-fetch paralelo de `pt.json`, rota `/` eager com `<app-servicos>` em `@defer`, e lazy-loading de `firebase/auth`.
- **SEO & Acessibilidade:** corrigida hierarquia de headings em todas as páginas (incluindo `<h1>` na homepage, `/angonap2`, artigos e políticas), padronizados todos os `<title>` com `| Angola Cables`, expandido pré-render + `sitemap.xml` para 38 rotas, adicionada página 404 (`NotFoundComponent`), JSON-LD enriquecido (`sameAs`, `contactPoint`, `BreadcrumbList`, `Article`), substituídas sidebars *Lorem ipsum* por links internos e adicionado *skip-to-content*.
- **Media & Firestore:** `public/` reduzido de **42,17 MB → 10,45 MB (-75,2%)** (SVGs -91,4%, PNGs → WebP, `og-angolacables.jpg` `1200×630` 60 KB, 109 órfãos removidos após cruzamento com 130 URLs do Firestore, 0 imagens `> 300 KB` e 0 `<img>` sem `alt`/`decoding`), `.htaccess` com cache/Brotli/Gzip e normalização dos URLs no Firestore.
