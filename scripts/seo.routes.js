/**
 * Fonte única de verdade das páginas públicas canónicas (https://angolacables.com).
 * Títulos optimizados (42–60 caracteres) e meta descriptions (135–160 caracteres)
 * alinhados com o SeoService e app.routes.ts para consistência total entre pré-render e hidratação.
 */
'use strict';

const SITE_URL = 'https://angolacables.com';
const SITE_NAME = 'Angola Cables';
const DEFAULT_IMAGE = `${SITE_URL}/img/og-angolacables.jpg`;

const page = (path, title, description, type = 'webpage', extra = {}) => ({
  path,
  title,
  description,
  type,
  priority: '0.85',
  changefreq: 'daily',
  ...extra,
});

const product = (slug, title, description, image = DEFAULT_IMAGE, priority = '0.9') =>
  page(`/product/${slug}`, title, description, 'product', {
    image,
    priority,
    changefreq: 'daily',
  });

const routes = [
  // Home
  page(
    '/',
    'Angola Cables | Conectividade, Cloud e Data Centers',
    'Operador global de telecomunicações com cabos submarinos SACS, MONET e WACS, data centers, cloud e cibersegurança para empresas em África e Américas.',
    'website',
    { priority: '1.0', changefreq: 'daily' },
  ),

  // Categorias Principais de Soluções (Menu)
  page(
    '/conectividade',
    'Conectividade Global: IP Transit e DIA | Angola Cables',
    'Soluções de conectividade submarina e terrestre: IP Transit, IPLC, Remote Peering, DIA, GDI e ACloud Connect via cabos SACS, MONET e WACS com SLA 24/7.',
    'service',
    { priority: '0.95', changefreq: 'daily', image: `${SITE_URL}/img/banner-iptransit-fix.webp` },
  ),
  page(
    '/cloud',
    'Cloud Empresarial e Kubernetes Gerido | Angola Cables',
    'Serviços de cloud soberana e escalável: Clouds2Africa, Backup2Africa, Managed Kubernetes e Storage-as-a-Service em data centers com suporte 24/7.',
    'service',
    { priority: '0.95', changefreq: 'daily', image: `${SITE_URL}/img/banner-cloud-2.webp` },
  ),
  page(
    '/data-center',
    'Serviços de Data Center e Colocation | Angola Cables',
    'Colocation de alta disponibilidade, Managed Services 24/7 e interconexão directa aos cabos SACS e MONET nos data centers AngoNAP em Luanda e Fortaleza.',
    'service',
    { priority: '0.95', changefreq: 'daily', image: `${SITE_URL}/img/servicos/datacenter.webp` },
  ),
  page(
    '/seguranca',
    'Cibersegurança Gerida, Anti-DDoS e WAF | Angola Cables',
    'Proteja redes, servidores de origem, aplicações e DNS com Clean Pipe Anti-DDoS, Origin Protection, WAF gerido e DNS Anycast monitorizados 24/7.',
    'service',
    { priority: '0.95', changefreq: 'daily', image: `${SITE_URL}/img/produtos/seguranca-hero.jpg` },
  ),
  page(
    '/security/report',
    'Relatório CiberSegurança África 2026 | Angola Cables',
    'Nigéria, Angola e África do Sul: os ataques DDoS, as leis e o que vimos na rede Shields2Africa da Angola Cables em 2026. Descarregue o relatório completo em PT ou EN.',
    'article',
    { priority: '0.95', changefreq: 'weekly', image: `${SITE_URL}/img/produtos/seguranca-banner.webp` },
  ),

  // Infra-estrutura & Data Centers
  page(
    '/datacenter',
    'Data Centers em Luanda e Fortaleza | Angola Cables',
    'Infra-estrutura neutra de data centers com certificação internacional, alta disponibilidade, segurança física 24/7 e interconexão directa aos cabos SACS.',
    'service',
    { priority: '0.9', changefreq: 'daily' },
  ),
  page(
    '/angonap2',
    'AngoNAP Fortaleza | Data Center e Hub de Interconexão',
    'Conheça o AngoNAP Fortaleza: data center neutro que interliga cabos submarinos SACS e MONET a operadores, provedores de cloud, CDNs e IXPs globais.',
    'service',
    { priority: '0.85', changefreq: 'daily' },
  ),

  // Portfólio de Produtos (Conectividade, Cloud, Cibersegurança, Data Center)
  product(
    'ip_transit',
    'IP Transit Global de Baixa Latência | Angola Cables',
    'Acesso à Internet wholesale e corporativo de alta velocidade com rotas redundantes via cabos submarinos SACS, MONET e WACS, SLA garantido e suporte NOC 24/7.',
    `${SITE_URL}/img/banner-iptransit-fix.webp`,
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
    `${SITE_URL}/img/remote-peering.webp`,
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
    `${SITE_URL}/img/clouds2africa.webp`,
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
    `${SITE_URL}/img/shields2africa_logo.png`,
  ),

  // Institucional, Confiança & Conversão
  page(
    '/sobre',
    'Sobre a Angola Cables | Backbone Global e Cabos Submarinos',
    'Multinacional de telecomunicações que opera o backbone atlântico com os cabos SACS, MONET e WACS, conectando África, Américas e Europa com baixa latência.',
  ),
  page(
    '/trust-center',
    'Trust Center | Certificações ISO e Segurança | Angola Cables',
    'Consulte as certificações ISO 27001, 22301, 9001, 20000-1 e 37001, rankings globais CAIDA ASRank e políticas de segurança e conformidade da Angola Cables.',
  ),
  page(
    '/contacto',
    'Contacte a Angola Cables | Vendas B2B e Suporte 24/7',
    'Fale com os especialistas da Angola Cables para soluções de IP Transit, cloud, colocation e cibersegurança, ou obtenha suporte técnico através do nosso NOC.',
  ),

  // Soluções Complementares, Conteúdo & Comunidade
  page(
    '/erp',
    'Cloud2ERP: Gestão Empresarial na Cloud | Angola Cables',
    'Cloud2ERP: solução ERP em cloud para gestão financeira, logística e operações, com implantação rápida, alta disponibilidade e suporte local.',
    'service',
    { priority: '0.8', changefreq: 'weekly' },
  ),
  page(
    '/virtualizacao',
    'Virtualização de Servidores e SD-WAN | Angola Cables',
    'Virtualização de servidores, routers virtuais e SD-WAN com plataformas escaláveis, isolamento de cargas de trabalho e gestão centralizada.',
    'service',
    { priority: '0.8', changefreq: 'weekly' },
  ),
  page(
    '/blog',
    'Blog de Conectividade, Cloud e Segurança | Angola Cables',
    'Artigos técnicos e análises da Angola Cables sobre conectividade global, cloud empresarial, data centers e cibersegurança.',
    'webpage',
    { priority: '0.8', changefreq: 'daily' },
  ),
  page(
    '/noticias',
    'Notícias e Comunicados | Angola Cables',
    'Últimas notícias, anúncios corporativos e novidades da Angola Cables e do sector internacional das telecomunicações.',
    'webpage',
    { priority: '0.8', changefreq: 'daily' },
  ),
  page(
    '/eventos',
    'Eventos e Conferências | Angola Cables',
    'Eventos, conferências e feiras internacionais de telecomunicações, cloud e data centers onde a Angola Cables marca presença.',
    'webpage',
    { priority: '0.75', changefreq: 'weekly' },
  ),
  page(
    '/recrutamento',
    'Carreiras e Recrutamento | Angola Cables',
    'Oportunidades de carreira e vagas abertas na Angola Cables em Angola e nas operações internacionais.',
    'webpage',
    { priority: '0.75', changefreq: 'weekly' },
  ),
  page(
    '/community-lists',
    'BGP Community Lists (AS37468) | Angola Cables',
    'Documentação técnica das BGP Community Lists da rede AS37468 da Angola Cables para engenharia de tráfego, peering e blackhole.',
    'webpage',
    { priority: '0.7', changefreq: 'monthly' },
  ),
  page(
    '/artigos',
    'Artigos Técnicos e Guias | Angola Cables',
    'Guias práticos e artigos técnicos sobre IP Transit, cibersegurança, cloud empresarial e infra-estrutura de rede.',
    'webpage',
    { priority: '0.75', changefreq: 'weekly' },
  ),
  page(
    '/artigos/ip-transit-chave',
    'IP Transit: O que é e Como Escolher | Angola Cables',
    'Guia completo sobre IP Transit: estrutura da Internet, peering vs trânsito, BGP, RPKI e critérios para escolher rotas redundantes.',
    'article',
    { priority: '0.75', changefreq: 'monthly', image: `${SITE_URL}/img/banner-iptransit.webp` },
  ),
  page(
    '/artigos/ciberseguranca',
    'Cibersegurança para Redes Empresariais | Angola Cables',
    'Boas práticas de cibersegurança para proteger redes e aplicações empresariais contra ataques DDoS, ransomware e indisponibilidade.',
    'article',
    { priority: '0.75', changefreq: 'monthly', image: `${SITE_URL}/img/produtos/seguranca-hero.jpg` },
  ),
  page(
    '/artigos/cloud2-como-montar',
    'Clouds2Africa: Como Montar a Sua Cloud | Angola Cables',
    'Passo a passo prático para criar máquinas virtuais, instalar Nginx e hospedar aplicações na plataforma Clouds2Africa da Angola Cables.',
    'article',
    { priority: '0.75', changefreq: 'monthly', image: `${SITE_URL}/img/banner-cloud-2.webp` },
  ),
];

module.exports = { SITE_URL, SITE_NAME, DEFAULT_IMAGE, routes };
