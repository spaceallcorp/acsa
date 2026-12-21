import { Injectable, Inject, inject, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

export type SeoPageType = 'website' | 'webpage' | 'service' | 'product' | 'article';

export interface SeoConfig {
  title?: string;
  description?: string;
  image?: string;
  path?: string;
  type?: SeoPageType;
  noindex?: boolean;
  lang?: string;
  authorName?: string;
  datePublished?: string;
}

const SITE_URL = 'https://angolacables.com';
const SITE_NAME = 'Angola Cables';
const DEFAULT_TITLE = 'Angola Cables | Conectividade, Cloud e Data Centers';
const DEFAULT_DESCRIPTION =
  'Operador global de telecomunicações com cabos submarinos SACS, MONET e WACS, data centers, cloud e cibersegurança para empresas em África e Américas.';
const DEFAULT_IMAGE = `${SITE_URL}/img/og-angolacables.jpg`;
const JSONLD_SCRIPT_ID = 'ac-seo-jsonld';
const NOINDEX_HOSTS = new Set(['pages.angolacables.com']);
const SOCIAL_PROFILES = [
  'https://ao.linkedin.com/company/angola-cables',
  'https://web.facebook.com/AngolaCables/',
  'https://www.instagram.com/angolacables/',
  'https://www.youtube.com/@AngolaCablesTV',
  'https://x.com/angola_cables',
];

const PRODUCT_SEO_PRESETS: Record<string, { title: string; description: string; image?: string }> = {
  ip_transit: {
    title: 'IP Transit Global de Baixa Latência | Angola Cables',
    description:
      'Acesso à Internet wholesale e corporativo de alta velocidade com rotas redundantes via cabos submarinos SACS, MONET e WACS, SLA garantido e suporte NOC 24/7.',
    image: '/img/banner-iptransit-fix.webp',
  },
  international_private_leased_circuit: {
    title: 'IPLC: Circuito Privado Internacional | Angola Cables',
    description:
      'Circuitos dedicados ponto-a-ponto entre África, Brasil, Europa e EUA com largura de banda garantida, baixa latência, privacidade total e SLA empresarial.',
  },
  remote_peering: {
    title: 'Remote Peering para IXPs Globais | Angola Cables',
    description:
      'Interligue a sua rede aos principais IXPs em África, Europa e Américas sem custos de presença física, reduzindo a latência e os custos de IP Transit.',
    image: '/img/remote-peering.webp',
  },
  direct_internet_access_dia: {
    title: 'Direct Internet Access (DIA) Dedicado | Angola Cables',
    description:
      'Ligação dedicada à Internet empresarial com banda simétrica garantida, IP fixo, redundância internacional no Atlântico e monitorização proactiva 24/7 com SLA.',
  },
  global_data_center_interconnection_gdi: {
    title: 'Global Data Center Interconnection (GDI) | Angola Cables',
    description:
      'Interconexão privada de baixa latência entre data centers em África, Brasil, Europa e EUA, com escalabilidade rápida e elevada resiliência para cargas críticas.',
  },
  acloud_connect: {
    title: 'ACloud Connect: Ligação Privada à Cloud | Angola Cables',
    description:
      'Conectividade dedicada e privada da sua infra-estrutura directamente aos maiores provedores de cloud pública, com segurança reforçada, baixa latência e SLA.',
  },
  clouds2africa: {
    title: 'Clouds2Africa: Plataforma Cloud Corporativa | Angola Cables',
    description:
      'Infra-estrutura cloud empresarial de computação, rede e armazenamento alojada nos data centers da Angola Cables, com soberania de dados e suporte local.',
    image: '/img/clouds2africa.webp',
  },
  backup2africa: {
    title: 'Backup2Africa: Backup e Disaster Recovery | Angola Cables',
    description:
      'Proteja os dados críticos da sua empresa com backup gerido e disaster recovery em cloud, replicação segura entre África e Brasil e suporte 24/7.',
  },
  managed_kubernetes: {
    title: 'Managed Kubernetes Empresarial | Angola Cables',
    description:
      'Implante e escale aplicações contentorizadas em clusters Kubernetes geridos com alta disponibilidade, segurança nativa e operação contínua 24/7.',
  },
  'storage-as-a-service': {
    title: 'Storage as a Service em Cloud | Angola Cables',
    description:
      'Armazenamento cloud escalável sob demanda com redundância geográfica, encriptação avançada e acesso de baixa latência para workloads empresariais críticos.',
  },
  'cleanpipe_-_anti-ddos': {
    title: 'CleanPipe Anti-DDoS para Redes e ISPs | Angola Cables',
    description:
      'Mitigação automática de ataques DDoS volumétricos e de aplicação em tempo real no backbone da Angola Cables, mantendo a continuidade da sua rede e serviços.',
  },
  'origin_protection_-_anti-ddos': {
    title: 'Origin Protection Anti-DDoS | Angola Cables',
    description:
      'Proteja servidores de origem, portais web e APIs contra ataques DDoS directos com filtragem avançada de tráfego, baixa latência e disponibilidade contínua.',
  },
  application_protection_service: {
    title: 'Application Protection Service (WAF) | Angola Cables',
    description:
      'Defenda aplicações web e APIs corporativas contra invasões, bots maliciosos e vulnerabilidades OWASP com WAF gerido e monitorização contínua de ameaças.',
  },
  dns_protection_service: {
    title: 'DNS Protection Service Gerido | Angola Cables',
    description:
      'Protecção de DNS autoritativo e recursivo contra ataques DDoS, cache poisoning e sequestro de domínio, assegurando resolução rápida e segura para a sua empresa.',
  },
  colocation: {
    title: 'Colocation em Data Centers | Angola Cables',
    description:
      'Aloje servidores e racks críticos nos data centers da Angola Cables em Luanda e Fortaleza com energia redundante, climatização e conectividade global.',
  },
  managed_services: {
    title: 'Managed Services de Rede e Infra-estrutura | Angola Cables',
    description:
      'Gestão proactiva 24/7 de redes, servidores, cloud e cibersegurança por engenheiros especializados da Angola Cables, maximizando performance e SLA.',
  },
  shields2africa: {
    title: 'Shields2Africa: Cibersegurança Gerida | Angola Cables',
    description:
      'Soluções abrangentes de cibersegurança gerida para empresas em África: protecção Anti-DDoS, WAF, segurança de DNS e monitorização contínua contra ciberameaças.',
    image: '/img/shields2africa_logo.png',
  },
};

const LOCALE_MAP: Record<string, string> = {
  pt: 'pt_PT',
  en: 'en_US',
  fr: 'fr_FR',
};

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private readonly titleService = inject(Title);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  private initialized = false;
  private currentLang = 'pt';

  constructor(@Inject(DOCUMENT) private readonly doc: Document) {}

  /**
   * Starts listening to Angular Router navigation events so every route
   * keeps <title>, meta description, robots, canonical, OG/Twitter, and JSON-LD in sync.
   */
  public init(): void {
    if (this.initialized) return;
    this.initialized = true;

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.applyFromActiveRoute(event.urlAfterRedirects);
      });

    this.applyFromActiveRoute(this.router.url);
  }

  /**
   * Synchronizes <html lang> and og:locale when the user changes language.
   */
  public setLanguage(lang: string): void {
    const normalized = (lang || 'pt').toLowerCase().slice(0, 2);
    this.currentLang = LOCALE_MAP[normalized] ? normalized : 'pt';

    if (this.isBrowser && this.doc?.documentElement) {
      this.doc.documentElement.lang = this.currentLang;
    }

    this.meta.updateTag({
      property: 'og:locale',
      content: LOCALE_MAP[this.currentLang] || 'pt_PT',
    });
  }

  /**
   * Updates all SEO tags for the current view (used both automatically on
   * route changes and explicitly by dynamic Firestore views such as products/articles).
   */
  public update(config: SeoConfig): void {
    const cleanPath = this.normalizePath(config.path ?? this.router.url);
    const url = `${SITE_URL}${cleanPath}`;
    const title = this.formatTitle(config.title || DEFAULT_TITLE);
    const description = this.cleanDescription(config.description || DEFAULT_DESCRIPTION);
    const image = this.normalizeImage(config.image);
    const type: SeoPageType = config.type || 'webpage';
    const ogType = type === 'article' ? 'article' : 'website';
    const isBlockedHost =
      this.isBrowser && NOINDEX_HOSTS.has(window.location.hostname.toLowerCase());
    const shouldNoindex = Boolean(config.noindex) || isBlockedHost;
    const robots = shouldNoindex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    if (config.lang) {
      this.setLanguage(config.lang);
    }

    this.titleService.setTitle(title);

    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'robots', content: robots });

    this.meta.updateTag({ property: 'og:type', content: ogType });
    this.meta.updateTag({ property: 'og:site_name', content: SITE_NAME });
    this.meta.updateTag({ property: 'og:locale', content: LOCALE_MAP[this.currentLang] || 'pt_PT' });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ property: 'og:image:secure_url', content: image });
    this.meta.updateTag({ property: 'og:image:alt', content: title });

    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:site', content: '@angola_cables' });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:image', content: image });
    this.meta.updateTag({ name: 'twitter:image:alt', content: title });

    this.updateCanonical(url);

    if (shouldNoindex) {
      this.removeJsonLd();
    } else {
      this.updateJsonLd({
        title,
        description,
        image,
        type,
        url,
        cleanPath,
        authorName: config.authorName,
        datePublished: config.datePublished,
      });
    }
  }

  public formatTitle(rawTitle: string, maxLength = 65): string {
    const cleaned = (rawTitle || DEFAULT_TITLE).replace(/\s+/g, ' ').trim();
    if (!cleaned) return DEFAULT_TITLE;

    // Preserve hand-crafted titles that already include brand or fit comfortably
    const hasBrand = /angola cables/i.test(cleaned);
    if (hasBrand) {
      const normalized = cleaned.replace(/\s+[-–]\s+Angola Cables$/i, ` | ${SITE_NAME}`);
      if (normalized.length <= maxLength) {
        return normalized;
      }
      const suffix = ` | ${SITE_NAME}`;
      const base = normalized.replace(/\s*\|\s*Angola Cables$/i, '').trim();
      const budget = Math.max(20, maxLength - suffix.length);
      return `${this.truncateAtWord(base, budget)}${suffix}`;
    }

    if (cleaned.length <= maxLength && cleaned.includes('|')) {
      return cleaned;
    }

    const suffix = ` | ${SITE_NAME}`;
    const budget = Math.max(20, maxLength - suffix.length);
    return `${this.truncateAtWord(cleaned, budget)}${suffix}`;
  }

  private truncateAtWord(text: string, maxLen: number): string {
    if (text.length <= maxLen) return text;
    const sliced = text.slice(0, maxLen - 1);
    const lastSpace = sliced.lastIndexOf(' ');
    const base = lastSpace > 16 ? sliced.slice(0, lastSpace) : sliced;
    return `${base.replace(/[,:;.\-–|]+$/, '').trimEnd()}…`;
  }

  public getProductPreset(slug: string): { title: string; description: string; image?: string } | undefined {
    return PRODUCT_SEO_PRESETS[slug];
  }

  private applyFromActiveRoute(url: string): void {
    let route = this.activatedRoute;
    while (route.firstChild) {
      route = route.firstChild;
    }

    const snapshot = route.snapshot;
    const seoData = (snapshot.data?.['seo'] as SeoConfig | undefined) ?? {};
    const routeTitle = typeof snapshot.routeConfig?.title === 'string'
      ? snapshot.routeConfig.title
      : undefined;

    const productId = snapshot.paramMap.get('id');
    const productPreset =
      snapshot.routeConfig?.path === 'product/:id' && productId
        ? PRODUCT_SEO_PRESETS[productId]
        : undefined;

    this.update({
      ...seoData,
      ...(productPreset ?? {}),
      title: productPreset?.title || seoData.title || routeTitle || DEFAULT_TITLE,
      path: url,
    });
  }

  private normalizePath(rawUrl: string): string {
    const withoutQuery = (rawUrl || '/').split('?')[0].split('#')[0];
    if (!withoutQuery || withoutQuery === '/' || withoutQuery === '/inicio') {
      return '/';
    }
    const prefixed = withoutQuery.startsWith('/') ? withoutQuery : `/${withoutQuery}`;
    return prefixed.length > 1 ? prefixed.replace(/\/+$/, '') : '/';
  }

  private normalizeImage(image?: string): string {
    if (!image) return DEFAULT_IMAGE;
    if (/^https?:\/\//i.test(image)) return image;
    return `${SITE_URL}${image.startsWith('/') ? image : `/${image}`}`;
  }

  private cleanDescription(raw: string): string {
    const plain = raw
      .replace(/<[^>]*>/g, ' ')
      .replace(/\\n/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!plain) return DEFAULT_DESCRIPTION;
    return plain.length > 160 ? `${plain.slice(0, 157).trimEnd()}...` : plain;
  }

  private updateCanonical(url: string): void {
    if (!this.doc?.head) return;

    const existing = Array.from(this.doc.head.querySelectorAll('link[rel="canonical"]'));
    let link = existing[0] as HTMLLinkElement | undefined;

    // Remove duplicate canonical tags if any exist
    existing.slice(1).forEach((el) => el.remove());

    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }

    link.setAttribute('href', url);
  }

  private buildBreadcrumbList(cleanPath: string, title: string, url: string): Record<string, unknown> | null {
    if (!cleanPath || cleanPath === '/') return null;

    const cleanLabel = title.replace(/\s*\|\s*Angola Cables$/i, '').trim() || title;
    const items: Array<{ name: string; item: string }> = [{ name: 'Início', item: `${SITE_URL}/` }];

    if (cleanPath.startsWith('/product/')) {
      items.push({ name: 'Conectividade & Soluções', item: `${SITE_URL}/conectividade` });
    } else if (cleanPath.startsWith('/artigo/') || cleanPath.startsWith('/artigos/')) {
      items.push({ name: 'Blog', item: `${SITE_URL}/blog` });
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

  private updateJsonLd(params: {
    title: string;
    description: string;
    image: string;
    type: SeoPageType;
    url: string;
    cleanPath: string;
    authorName?: string;
    datePublished?: string;
  }): void {
    if (!this.doc?.head) return;

    const existingScripts = Array.from(
      this.doc.head.querySelectorAll('script[type="application/ld+json"]')
    );
    let script = this.doc.getElementById(JSONLD_SCRIPT_ID) as HTMLScriptElement | null;

    existingScripts.forEach((el) => {
      if (el !== script) {
        el.remove();
      }
    });

    if (!script) {
      script = this.doc.createElement('script');
      script.id = JSONLD_SCRIPT_ID;
      script.type = 'application/ld+json';
      this.doc.head.appendChild(script);
    }

    const pageType =
      params.type === 'product'
        ? 'Product'
        : params.type === 'article'
          ? 'Article'
          : params.type === 'service'
            ? 'Service'
            : 'WebPage';

    const pageNode: Record<string, unknown> = {
      '@type': pageType,
      '@id': `${params.url}#main`,
      url: params.url,
      name: params.title,
      description: params.description,
      image: params.image,
      isPartOf: { '@id': `${SITE_URL}/#website` },
    };

    if (params.type === 'article') {
      pageNode['headline'] = params.title.replace(/\s*\|\s*Angola Cables$/i, '').trim();
      pageNode['image'] = params.image;
      pageNode['publisher'] = { '@id': `${SITE_URL}/#organization` };
      pageNode['author'] = params.authorName
        ? { '@type': 'Person', name: params.authorName }
        : { '@id': `${SITE_URL}/#organization` };
      if (params.datePublished) {
        pageNode['datePublished'] = params.datePublished;
      }
    } else if (params.type === 'product') {
      pageNode['brand'] = { '@type': 'Brand', name: SITE_NAME };
      pageNode['image'] = params.image;
    } else if (params.type === 'service') {
      pageNode['provider'] = { '@id': `${SITE_URL}/#organization` };
    }

    const graph: Record<string, unknown>[] = [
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
        inLanguage: this.currentLang,
      },
      pageNode,
    ];

    const breadcrumb = this.buildBreadcrumbList(params.cleanPath, params.title, params.url);
    if (breadcrumb) {
      graph.push(breadcrumb);
    }

    const payload = {
      '@context': 'https://schema.org',
      '@graph': graph,
    };

    script.textContent = JSON.stringify(payload);
  }

  private removeJsonLd(): void {
    if (!this.doc?.head) return;
    this.doc.head
      .querySelectorAll('script[type="application/ld+json"]')
      .forEach((el) => el.remove());
  }
}
