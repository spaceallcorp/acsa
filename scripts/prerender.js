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
const { SITE_URL, SITE_NAME, DEFAULT_IMAGE, routes } = require('./seo.routes');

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

function jsonLd(route, url) {
  const graph = [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/img/logo-partners.png`,
      image: DEFAULT_IMAGE,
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
    page.headline = route.title;
    page.image = route.image || DEFAULT_IMAGE;
    page.publisher = { '@id': `${SITE_URL}/#organization` };
  }
  if (route.type === 'product') {
    page.brand = { '@type': 'Brand', name: SITE_NAME };
    page.image = route.image || DEFAULT_IMAGE;
  }
  if (route.type === 'service') {
    page.provider = { '@id': `${SITE_URL}/#organization` };
  }

  graph.push(page);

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
      `  <meta property="og:image:width" content="1920">\n` +
      `  <meta property="og:image:height" content="1080">\n`
    : '';

  return `  <title>${esc(route.title)}</title>\n` +
    `  <meta name="description" content="${esc(route.description)}">\n` +
    `  <meta name="robots" content="index, follow">\n` +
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
    `  <meta name="twitter:title" content="${esc(route.title)}">\n` +
    `  <meta name="twitter:description" content="${esc(route.description)}">\n` +
    `  <meta name="twitter:image" content="${esc(image)}">\n` +
    `  <meta name="twitter:image:alt" content="${esc(route.title)}">\n` +
    `  <script id="ac-seo-jsonld" type="application/ld+json">${jsonLd(route, url)}</script>\n`;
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
    .map((r) => `<li><a href="${esc(r.path)}">${esc(r.title.replace(/\s*-\s*Angola Cables$/i, ''))}</a></li>`)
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

function writeHtml(route, template) {
  const html = stripGenericSeo(template)
    .replace(
      /<\/head>/i,
      `<!-- Pré-renderizado para ${esc(pageUrl(route.path))} -->\n${seoHead(route)}  </head>`,
    )
    .replace(/<app-root>\s*<\/app-root>/i, semanticFallback(route));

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

function main() {
  if (!fs.existsSync(SOURCE_HTML)) {
    throw new Error(`Build não encontrado em ${SOURCE_HTML}. Corre "ng build" primeiro.`);
  }

  const template = fs.readFileSync(SOURCE_HTML, 'utf8');
  const sitemap = buildSitemap();
  const robots = buildRobots();

  const written = routes.map((route) => writeHtml(route, template));

  // Mantém também os ficheiros de origem alinhados com o domínio principal.
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap, 'utf8');
  fs.writeFileSync(path.join(DIST, 'robots.txt'), robots, 'utf8');
  fs.writeFileSync(path.join(PUBLIC, 'sitemap.xml'), sitemap, 'utf8');
  fs.writeFileSync(path.join(PUBLIC, 'robots.txt'), robots, 'utf8');

  console.log(`Pré-render: ${written.length} páginas HTML estáticas geradas.`);
  console.log(`Canonical/og:url/sitemap/robots: ${SITE_URL}`);
  console.log(`Exemplos: ${written.slice(0, 5).join(', ')}`);
}

main();
