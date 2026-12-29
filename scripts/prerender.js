/**
 * Pré-render estático (SSG) das páginas públicas da Angola Cables.
 *
 * Gera um ficheiro index.html por rota pública com:
 *   - <title>, meta description e meta robots únicos
 *   - link rel="canonical" apontando para https://angolacables.com
 *   - tags Open Graph / Twitter com og:url no domínio principal
 *   - dados estruturados (JSON-LD) por tipo de página
 *   - conteúdo HTML semântico inicial dentro de <app-root> (substituído pelo Angular na hidratação)
 *
 * Também gera o sitemap.xml e o robots.txt do domínio principal.
 * Funciona como script "postbuild" (ver package.json).
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { SITE_URL, SITE_NAME, DEFAULT_IMAGE, getResolvedSeoConfig } = require('./seo.routes');
const { routes, parsed } = getResolvedSeoConfig();

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist', 'part', 'browser');
const PUBLIC = path.join(ROOT, 'public');
const SOURCE_HTML = path.join(DIST, 'index.html');
const TODAY = new Date().toISOString().slice(0, 10);

const PRIMARY_NAV = [
  { path: '/', label: 'Angola Cables' },
  { path: '/conectividade', label: 'Conectividade' },
  { path: '/cloud', label: 'Cloud' },
  { path: '/data-center', label: 'Data Center' },
  { path: '/seguranca', label: 'Cibersegurança' },
  { path: '/sobre', label: 'Sobre Nós' },
  { path: '/trust-center', label: 'Trust Center' },
  { path: '/contacto', label: 'Contacto' },
];

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function pageUrl(routePath) {
  return `${SITE_URL}${routePath}`;
}

const SOCIAL_PROFILES = [
  'https://ao.linkedin.com/company/angola-cables',
  'https://web.facebook.com/AngolaCables/',
  'https://www.instagram.com/angolacables/',
  'https://www.youtube.com/@AngolaCablesTV',
  'https://x.com/angola_cables',
];

function buildBreadcrumbs(route, url) {
  if (!route.path || route.path === '/') return null;
  const cleanLabel = route.title.replace(/\s*[-|]\s*Angola Cables$/i, '').trim() || route.title;
  const items = [{ name: 'Início', item: `${SITE_URL}/` }];
  if (route.path.startsWith('/product/')) {
    items.push({ name: 'Conectividade & Soluções', item: `${SITE_URL}/conectividade` });
  } else if (route.path.startsWith('/artigos/')) {
    items.push({ name: 'Blog', item: `${SITE_URL}/blog` });
  } else if (route.path === '/security/report') {
    items.push({ name: 'Cibersegurança', item: `${SITE_URL}/seguranca` });
  }
  items.push({ name: cleanLabel, item: url });

  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: items.map((entry, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}

function jsonLd(route, url) {
  const graph = [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/img/logo-partners.png`,
      image: DEFAULT_IMAGE,
      sameAs: SOCIAL_PROFILES,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        url: `${SITE_URL}/contacto`,
        availableLanguage: ['Portuguese', 'English', 'French'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'pt',
    },
  ];

  const page = {
    '@type': route.type === 'product' ? 'Product'
      : route.type === 'article' ? 'Article'
        : route.type === 'service' ? 'Service' : 'WebPage',
    '@id': `${url}#main`,
    url,
    name: route.title,
    description: route.description,
    image: route.image || DEFAULT_IMAGE,
    isPartOf: { '@id': `${SITE_URL}/#website` },
  };

  if (route.type === 'article') {
    page.headline = route.title.replace(/\s*[-|]\s*Angola Cables$/i, '').trim();
    page.image = route.image || DEFAULT_IMAGE;
    page.publisher = { '@id': `${SITE_URL}/#organization` };
    page.author = { '@id': `${SITE_URL}/#organization` };
  }
  if (route.type === 'product') {
    page.brand = { '@type': 'Brand', name: SITE_NAME };
    page.image = route.image || DEFAULT_IMAGE;
  }
  if (route.type === 'service') {
    page.provider = { '@id': `${SITE_URL}/#organization` };
  }

  graph.push(page);

  const breadcrumb = buildBreadcrumbs(route, url);
  if (breadcrumb) {
    graph.push(breadcrumb);
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
    .replace(/</g, '\\u003c');
}

function seoHead(route) {
  const url = pageUrl(route.path);
  const image = route.image || DEFAULT_IMAGE;
  const isDefaultImage = image === DEFAULT_IMAGE;
  const ogType = route.type === 'article' ? 'article' : 'website';
  const imageMeta = isDefaultImage
    ? `  <meta property="og:image:type" content="image/jpeg">\n` +
      `  <meta property="og:image:width" content="1200">\n` +
      `  <meta property="og:image:height" content="630">\n`
    : '';

  return `  <!-- Pré-renderizado para ${esc(url)} -->\n` +
    `  <title>${esc(route.title)}</title>\n` +
    `  <meta name="description" content="${esc(route.description)}">\n` +
    `  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">\n` +
    `  <link rel="canonical" href="${esc(url)}">\n` +
    `  <meta property="og:type" content="${ogType}">\n` +
    `  <meta property="og:site_name" content="${esc(SITE_NAME)}">\n` +
    `  <meta property="og:locale" content="pt_PT">\n` +
    `  <meta property="og:locale:alternate" content="en_US">\n` +
    `  <meta property="og:locale:alternate" content="fr_FR">\n` +
    `  <meta property="og:title" content="${esc(route.title)}">\n` +
    `  <meta property="og:description" content="${esc(route.description)}">\n` +
    `  <meta property="og:url" content="${esc(url)}">\n` +
    `  <meta property="og:image" content="${esc(image)}">\n` +
    `  <meta property="og:image:secure_url" content="${esc(image)}">\n` +
    imageMeta +
    `  <meta property="og:image:alt" content="${esc(route.title)}">\n` +
    `  <meta name="twitter:card" content="summary_large_image">\n` +
    `  <meta name="twitter:site" content="@angola_cables">\n` +
    `  <meta name="twitter:title" content="${esc(route.title)}">\n` +
    `  <meta name="twitter:description" content="${esc(route.description)}">\n` +
    `  <meta name="twitter:image" content="${esc(image)}">\n` +
    `  <meta name="twitter:image:alt" content="${esc(route.title)}">\n` +
    `  <script id="ac-seo-jsonld" type="application/ld+json">${jsonLd(route, url)}</script>`;
}

/**
 * Gera conteúdo HTML semântico mínimo dentro de <app-root> para crawlers
 * que indexam a resposta inicial sem aguardar a execução completa de JS.
 * O Angular substitui automaticamente o conteúdo de <app-root> ao arrancar.
 */
function semanticFallback(route) {
  const heading = route.title.replace(/\s*[-|]\s*Angola Cables$/i, '').trim() || route.title;
  const navLinks = PRIMARY_NAV
    .map((item) => `<li><a href="${esc(item.path)}">${esc(item.label)}</a></li>`)
    .join('');

  const related = routes
    .filter((r) => r.path !== route.path && (r.type === 'product' || r.type === 'service'))
    .slice(0, 8)
    .map((r) => `<li><a href="${esc(r.path)}">${esc(r.title.replace(/\s*[-|]\s*Angola Cables$/i, ''))}</a></li>`)
    .join('');

  return `<app-root>` +
    `<main style="min-height:100vh;background:#02071a;color:#f8fafc;font-family:Poppins,sans-serif;padding:48px 24px;box-sizing:border-box">` +
    `<div style="max-width:960px;margin:0 auto">` +
    `<header style="margin-bottom:28px"><nav aria-label="Navegação principal"><ul style="display:flex;flex-wrap:wrap;gap:14px;list-style:none;padding:0;margin:0">${navLinks}</ul></nav></header>` +
    `<article><h1 style="font-size:2rem;line-height:1.2;margin:0 0 14px;color:#ffffff">${esc(heading)}</h1><p style="font-size:1.05rem;line-height:1.6;color:#cbd5e1;margin:0 0 28px">${esc(route.description)}</p></article>` +
    `<section aria-label="Soluções"><ul style="display:grid;gap:8px;list-style:none;padding:0;margin:0">${related}</ul></section>` +
    `</div></main>` +
    `</app-root>`;
}

/** Remove os metadados genéricos do index.html para não duplicar tags. */
function stripGenericSeo(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="(?:description|robots)"[^>]*>/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*>/gi, '')
    .replace(/<meta\s+(?:name|property)="(?:og:|twitter:)[^"]*"[^>]*>/gi, '')
    .replace(/<script[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi, '');
}

const ROUTE_HERO_PRELOADS = {
  '/conectividade':
    '<link rel="preload" as="image" href="/img/servicos/cabelhaco-servicos.webp" imagesrcset="/img/servicos/cabelhaco-servicos-800.webp 800w, /img/servicos/cabelhaco-servicos.webp 1536w" imagesizes="100vw" fetchpriority="high">',
  '/cloud':
    '<link rel="preload" as="image" href="/img/banner-cloud-2.webp" fetchpriority="high">',
  '/data-center':
    '<link rel="preload" as="image" href="/img/servicos/datacenter.webp" imagesrcset="/img/servicos/datacenter-800.webp 800w, /img/servicos/datacenter.webp 1600w" imagesizes="100vw" fetchpriority="high">',
  '/seguranca':
    '<link rel="preload" as="image" href="/img/trustcenter-banner.webp" fetchpriority="high">',
  '/security/report':
    '<link rel="preload" as="image" href="/img/produtos/seguranca-banner.webp" fetchpriority="high">',
};

/** Mantém o preload do mapa apenas na homepage; aplica preload dedicado nas categorias e remove nas restantes. */
function adjustHeroPreload(html, route) {
  if (route.path === '/') {
    return html;
  }
  const replacement = ROUTE_HERO_PRELOADS[route.path] ? `\n  ${ROUTE_HERO_PRELOADS[route.path]}` : '';
  const hasMarker = /<!--\s*HERO-PRELOAD:START\s*-->[\s\S]*?<!--\s*HERO-PRELOAD:END\s*-->/i.test(html);
  if (hasMarker) {
    return html.replace(/\s*<!--\s*HERO-PRELOAD:START\s*-->[\s\S]*?<!--\s*HERO-PRELOAD:END\s*-->/i, replacement);
  }
  return html.replace(/\s*<link\s+[^>]*rel="preload"[^>]*angolacablesmapa-geral-032026\.webp[^>]*>/i, replacement);
}

function writeHtml(route, template) {
  const seoBlock = seoHead(route);
  let html;

  if (/<!--\s*SEO:START\s*-->[\s\S]*?<!--\s*SEO:END\s*-->/i.test(template)) {
    html = template.replace(
      /<!--\s*SEO:START\s*-->[\s\S]*?<!--\s*SEO:END\s*-->/i,
      seoBlock.trimStart(),
    );
  } else {
    html = stripGenericSeo(template).replace(
      /<\/head>/i,
      `${seoBlock}\n  </head>`,
    );
  }

  html = adjustHeroPreload(html, route).replace(/<app-root>\s*<\/app-root>/i, semanticFallback(route));

  const relative = route.path === '/' ? '' : route.path.replace(/^\//, '');
  const dir = path.join(DIST, relative);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
  return path.relative(ROOT, path.join(dir, 'index.html'));
}

function buildSitemap() {
  const urls = routes.map((route) =>
    `  <url>\n` +
    `    <loc>${esc(pageUrl(route.path))}</loc>\n` +
    `    <lastmod>${TODAY}</lastmod>\n` +
    `    <changefreq>${route.changefreq}</changefreq>\n` +
    `    <priority>${route.priority}</priority>\n` +
    `  </url>`,
  ).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function buildRobots() {
  return `# Robots.txt for Angola Cables\n` +
    `# Website: ${SITE_URL}\n\n` +
    `User-agent: *\n` +
    `Allow: /\n\n` +
    `# Rotas privadas / administrativas\n` +
    `Disallow: /login\n` +
    `Disallow: /dashboard\n` +
    `Disallow: /conta\n` +
    `Disallow: /mkt-proibido\n` +
    `Disallow: /postar\n` +
    `Disallow: /postar-vaga\n\n` +
    `Sitemap: ${SITE_URL}/sitemap.xml\n`;
}

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildHtaccessRedirectBlock(redirects) {
  const lines = redirects.map(
    ({ from, to }) => `  RewriteRule ^${escapeRegex(from)}/?$ ${to} [R=301,L]`,
  );
  return [
    '  # AUTO-REDIRECTS:START (sincronizado automaticamente a partir de src/app/app.routes.ts)',
    ...lines,
    '  # AUTO-REDIRECTS:END',
  ].join('\n');
}

function buildHtaccessSpaBlock(parsedRoutes) {
  const dynamicList = [...new Set(parsedRoutes.dynamicPrefixes)].sort();
  const exactRoutes = [
    ...parsedRoutes.publicStatic.map((r) => r.cleanPath).filter(Boolean),
    ...parsedRoutes.noindexStatic.map((r) => r.cleanPath).filter(Boolean),
  ];
  const uniqueExact = [...new Set(exactRoutes)];

  const lines = [
    '  # AUTO-SPA-ROUTES:START (sincronizado automaticamente a partir de src/app/app.routes.ts)',
  ];
  if (dynamicList.length > 0) {
    lines.push(`  RewriteRule ^(${dynamicList.map(escapeRegex).join('|')})(/|$) index.html [L]`);
  }
  if (uniqueExact.length > 0) {
    lines.push(`  RewriteRule ^(${uniqueExact.map(escapeRegex).join('|')})$ index.html [L]`);
  }
  lines.push('  # AUTO-SPA-ROUTES:END');
  return lines.join('\n');
}

function syncHtaccess(parsedRoutes) {
  const publicHtaccessPath = path.join(PUBLIC, '.htaccess');
  const distHtaccessPath = path.join(DIST, '.htaccess');

  if (!fs.existsSync(publicHtaccessPath)) {
    throw new Error(`Ficheiro .htaccess não encontrado em ${publicHtaccessPath}`);
  }

  let content = fs.readFileSync(publicHtaccessPath, 'utf8');
  const redirectPattern = /[ \t]*# AUTO-REDIRECTS:START[\s\S]*?# AUTO-REDIRECTS:END/;
  const spaPattern = /[ \t]*# AUTO-SPA-ROUTES:START[\s\S]*?# AUTO-SPA-ROUTES:END/;

  if (!redirectPattern.test(content) || !spaPattern.test(content)) {
    throw new Error(
      'public/.htaccess deve conter os marcadores AUTO-REDIRECTS:START/END e AUTO-SPA-ROUTES:START/END.',
    );
  }

  const nextContent = content
    .replace(redirectPattern, buildHtaccessRedirectBlock(parsedRoutes.redirects))
    .replace(spaPattern, buildHtaccessSpaBlock(parsedRoutes));

  if (nextContent !== content) {
    fs.writeFileSync(publicHtaccessPath, nextContent, 'utf8');
  }
  fs.writeFileSync(distHtaccessPath, nextContent, 'utf8');
}

function main() {
  if (!fs.existsSync(SOURCE_HTML)) {
    throw new Error(`Build não encontrado em ${SOURCE_HTML}. Corre "ng build" primeiro.`);
  }

  const template = fs.readFileSync(SOURCE_HTML, 'utf8');
  const sitemap = buildSitemap();
  const robots = buildRobots();

  const written = routes.map((route) => writeHtml(route, template));

  // Mantém também os ficheiros de origem e de distribuição sincronizados com app.routes.ts
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap, 'utf8');
  fs.writeFileSync(path.join(DIST, 'robots.txt'), robots, 'utf8');
  fs.writeFileSync(path.join(PUBLIC, 'sitemap.xml'), sitemap, 'utf8');
  fs.writeFileSync(path.join(PUBLIC, 'robots.txt'), robots, 'utf8');
  syncHtaccess(parsed);

  console.log(`Pré-render: ${written.length} páginas HTML estáticas geradas automaticamente (app.routes.ts + catálogo).`);
  console.log(`.htaccess sincronizado: ${parsed.redirects.length} redirects 301, ${parsed.dynamicPrefixes.length} prefixos dinâmicos, ${parsed.publicStatic.length + parsed.noindexStatic.length - 1} rotas SPA.`);
  console.log(`Canonical/og:url/sitemap/robots: ${SITE_URL}`);
  console.log(`Exemplos: ${written.slice(0, 5).join(', ')}`);
}

main();
