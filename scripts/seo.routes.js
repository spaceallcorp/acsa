/**
 * Configuração SEO complementar para o pré-render estático (https://angolacables.com).
 *
 * As rotas estáticas públicas, redirects e rotas SPA são descobertos AUTOMATICAMENTE
 * a partir de src/app/app.routes.ts (via scripts/parse-app-routes.js).
 *
 * Este ficheiro mantém apenas:
 *   1. Constantes globais do site (SITE_URL, SITE_NAME, DEFAULT_IMAGE)
 *   2. Overrides opcionais de prioridade/changefreq/imagem por rota estática
 *   3. Slugs dinâmicos do catálogo (/product/:slug) que não constam individualmente no app.routes.ts
 */
'use strict';

const { parseAppRoutes } = require('./parse-app-routes');

const SITE_URL = 'https://angolacables.com';
const SITE_NAME = 'Angola Cables';
const DEFAULT_IMAGE = `${SITE_URL}/img/og-angolacables.jpg`;

function normalizeImageUrl(image) {
  if (!image) return DEFAULT_IMAGE;
  if (/^https?:\/\//i.test(image)) return image;
  return `${SITE_URL}${image.startsWith('/') ? image : `/${image}`}`;
}

const product = (slug, title, description, image = DEFAULT_IMAGE, priority = '0.9') => ({
  path: `/product/${slug}`,
  title,
  description,
  type: 'product',
  image: normalizeImageUrl(image),
  priority,
  changefreq: 'daily',
});

/** Overrides opcionais de sitemap (priority/changefreq/image) para rotas estáticas descobertas em app.routes.ts */
const routeMetaOverrides = {
  '/': { priority: '1.0', changefreq: 'daily' },
  '/conectividade': { priority: '0.95', changefreq: 'daily', image: '/img/banner-iptransit-fix.webp' },
  '/cloud': { priority: '0.95', changefreq: 'daily', image: '/img/banner-cloud-2.webp' },
  '/data-center': { priority: '0.95', changefreq: 'daily', image: '/img/servicos/datacenter.webp' },
  '/seguranca': { priority: '0.95', changefreq: 'daily', image: '/img/produtos/seguranca-hero.jpg' },
  '/security/report': { priority: '0.95', changefreq: 'weekly', image: '/img/produtos/seguranca-banner.webp' },
  '/datacenter': { priority: '0.9', changefreq: 'daily' },
  '/angonap2': { priority: '0.85', changefreq: 'daily' },
  '/erp': { priority: '0.8', changefreq: 'weekly' },
  '/virtualizacao': { priority: '0.8', changefreq: 'weekly' },
  '/blog': { priority: '0.8', changefreq: 'daily' },
  '/noticias': { priority: '0.8', changefreq: 'daily' },
  '/eventos': { priority: '0.75', changefreq: 'weekly' },
  '/recrutamento': { priority: '0.75', changefreq: 'weekly' },
  '/community-lists': { priority: '0.7', changefreq: 'monthly' },
  '/artigos': { priority: '0.75', changefreq: 'weekly' },
  '/artigos/ip-transit-chave': { priority: '0.75', changefreq: 'monthly', image: '/img/banner-iptransit.webp' },
  '/artigos/ciberseguranca': { priority: '0.75', changefreq: 'monthly', image: '/img/produtos/seguranca-hero.jpg' },
  '/artigos/cloud2-como-montar': { priority: '0.75', changefreq: 'monthly', image: '/img/banner-cloud-2.webp' },
  '/indicador': { priority: '0.75', changefreq: 'weekly' },
  '/agente': { priority: '0.75', changefreq: 'monthly' },
};

/** Slugs canónicos de produtos servidos pela rota dinâmica /product/:id */
const dynamicProductRoutes = [
  product(
    'ip_transit',
    'IP Transit Global de Baixa Latência | Angola Cables',
    'Acesso à Internet wholesale e corporativo de alta velocidade com rotas redundantes via cabos submarinos SACS, MONET e WACS, SLA garantido e suporte NOC 24/7.',
    '/img/banner-iptransit-fix.webp',
  ),
  product(
    'international_private_leased_circuit',
    'IPLC: Circuito Privado Internacional | Angola Cables',
    'Circuitos dedicados ponto-a-ponto entre África, Brasil, Europa e EUA com largura de banda garantida, baixa latência, privacidade total e SLA empresarial.',
  ),
  product(
    'remote_peering',
    'Remote Peering para IXPs Globais | Angola Cables',
    'Interligue a sua rede aos principais IXPs em África, Europa e Américas sem custos de presença física, reduzindo a latência e os custos de IP Transit.',
    '/img/remote-peering.webp',
  ),
  product(
    'direct_internet_access_dia',
    'Direct Internet Access (DIA) Dedicado | Angola Cables',
    'Ligação dedicada à Internet empresarial com banda simétrica garantida, IP fixo, redundância internacional no Atlântico e monitorização proactiva 24/7 com SLA.',
  ),
  product(
    'global_data_center_interconnection_gdi',
    'Global Data Center Interconnection (GDI) | Angola Cables',
    'Interconexão privada de baixa latência entre data centers em África, Brasil, Europa e EUA, com escalabilidade rápida e elevada resiliência para cargas críticas.',
  ),
  product(
    'acloud_connect',
    'ACloud Connect: Ligação Privada à Cloud | Angola Cables',
    'Conectividade dedicada e privada da sua infra-estrutura directamente aos maiores provedores de cloud pública, com segurança reforçada, baixa latência e SLA.',
  ),
  product(
    'clouds2africa',
    'Clouds2Africa: Plataforma Cloud Corporativa | Angola Cables',
    'Infra-estrutura cloud empresarial de computação, rede e armazenamento alojada nos data centers da Angola Cables, com soberania de dados e suporte local.',
    '/img/clouds2africa.webp',
  ),
  product(
    'backup2africa',
    'Backup2Africa: Backup e Disaster Recovery | Angola Cables',
    'Proteja os dados críticos da sua empresa com backup gerido e disaster recovery em cloud, replicação segura entre África e Brasil e suporte 24/7.',
    DEFAULT_IMAGE,
    '0.85',
  ),
  product(
    'managed_kubernetes',
    'Managed Kubernetes Empresarial | Angola Cables',
    'Implante e escale aplicações contentorizadas em clusters Kubernetes geridos com alta disponibilidade, segurança nativa e operação contínua 24/7.',
    DEFAULT_IMAGE,
    '0.85',
  ),
  product(
    'storage-as-a-service',
    'Storage as a Service em Cloud | Angola Cables',
    'Armazenamento cloud escalável sob demanda com redundância geográfica, encriptação avançada e acesso de baixa latência para workloads empresariais críticos.',
    DEFAULT_IMAGE,
    '0.85',
  ),
  product(
    'cleanpipe_-_anti-ddos',
    'CleanPipe Anti-DDoS para Redes e ISPs | Angola Cables',
    'Mitigação automática de ataques DDoS volumétricos e de aplicação em tempo real no backbone da Angola Cables, mantendo a continuidade da sua rede e serviços.',
    DEFAULT_IMAGE,
    '0.85',
  ),
  product(
    'origin_protection_-_anti-ddos',
    'Origin Protection Anti-DDoS | Angola Cables',
    'Proteja servidores de origem, portais web e APIs contra ataques DDoS directos com filtragem avançada de tráfego, baixa latência e disponibilidade contínua.',
    DEFAULT_IMAGE,
    '0.85',
  ),
  product(
    'application_protection_service',
    'Application Protection Service (WAF) | Angola Cables',
    'Defenda aplicações web e APIs corporativas contra invasões, bots maliciosos e vulnerabilidades OWASP com WAF gerido e monitorização contínua de ameaças.',
    DEFAULT_IMAGE,
    '0.85',
  ),
  product(
    'dns_protection_service',
    'DNS Protection Service Gerido | Angola Cables',
    'Protecção de DNS autoritativo e recursivo contra ataques DDoS, cache poisoning e sequestro de domínio, assegurando resolução rápida e segura para a sua empresa.',
    DEFAULT_IMAGE,
    '0.85',
  ),
  product(
    'colocation',
    'Colocation em Data Centers | Angola Cables',
    'Aloje servidores e racks críticos nos data centers da Angola Cables em Luanda e Fortaleza com energia redundante, climatização e conectividade global.',
  ),
  product(
    'managed_services',
    'Managed Services de Rede e Infra-estrutura | Angola Cables',
    'Gestão proactiva 24/7 de redes, servidores, cloud e cibersegurança por engenheiros especializados da Angola Cables, maximizando performance e SLA.',
    DEFAULT_IMAGE,
    '0.85',
  ),
  product(
    'shields2africa',
    'Shields2Africa: Cibersegurança Gerida | Angola Cables',
    'Soluções abrangentes de cibersegurança gerida para empresas em África: protecção Anti-DDoS, WAF, segurança de DNS e monitorização contínua contra ciberameaças.',
    '/img/shields2africa_logo.png',
  ),
];

function getResolvedSeoConfig() {
  const parsed = parseAppRoutes();
  const seen = new Set();
  const resolvedRoutes = [];

  for (const r of parsed.publicStatic) {
    const override = routeMetaOverrides[r.path] || {};
    const title = override.title || r.title || `${SITE_NAME}`;
    const description =
      override.description ||
      r.description ||
      'Operador global de telecomunicações com cabos submarinos, data centers, cloud e cibersegurança.';
    const image = normalizeImageUrl(override.image || r.image);

    resolvedRoutes.push({
      path: r.path,
      title,
      description,
      type: override.type || r.type || 'webpage',
      image,
      priority: override.priority || r.priority || '0.85',
      changefreq: override.changefreq || r.changefreq || 'weekly',
    });
    seen.add(r.path);
  }

  for (const prod of dynamicProductRoutes) {
    if (!seen.has(prod.path)) {
      resolvedRoutes.push(prod);
      seen.add(prod.path);
    }
  }

  return {
    routes: resolvedRoutes,
    parsed,
  };
}

const { routes } = getResolvedSeoConfig();

module.exports = {
  SITE_URL,
  SITE_NAME,
  DEFAULT_IMAGE,
  routeMetaOverrides,
  dynamicProductRoutes,
  getResolvedSeoConfig,
  routes,
};
