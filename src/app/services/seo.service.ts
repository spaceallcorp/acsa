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
}

const SITE_URL = 'https://angolacables.com';
const SITE_NAME = 'Angola Cables';
const DEFAULT_TITLE = 'Angola Cables | Conectividade, Cloud e Data Center';
const DEFAULT_DESCRIPTION =
  'A Angola Cables é um operador global de telecomunicações com cabo submarino SACS, data centers, cloud, cibersegurança e soluções de conectividade para empresas.';
const DEFAULT_IMAGE = `${SITE_URL}/img/og-angolacables.jpg`;
const JSONLD_SCRIPT_ID = 'ac-seo-jsonld';
const NOINDEX_HOSTS = new Set(['pages.angolacables.com']);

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
    const title = (config.title || DEFAULT_TITLE).trim();
    const description = this.cleanDescription(config.description || DEFAULT_DESCRIPTION);
    const image = this.normalizeImage(config.image);
    const type: SeoPageType = config.type || 'webpage';
    const ogType = type === 'article' ? 'article' : 'website';
    const isBlockedHost =
      this.isBrowser && NOINDEX_HOSTS.has(window.location.hostname.toLowerCase());
    const shouldNoindex = Boolean(config.noindex) || isBlockedHost;
    const robots = shouldNoindex ? 'noindex, nofollow' : 'index, follow';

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
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:image', content: image });
    this.meta.updateTag({ name: 'twitter:image:alt', content: title });

    this.updateCanonical(url);

    if (shouldNoindex) {
      this.removeJsonLd();
    } else {
      this.updateJsonLd({ title, description, image, type, url });
    }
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

    this.update({
      ...seoData,
      title: seoData.title || routeTitle || DEFAULT_TITLE,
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

  private updateJsonLd(params: {
    title: string;
    description: string;
    image: string;
    type: SeoPageType;
    url: string;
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
      pageNode['headline'] = params.title;
      pageNode['image'] = params.image;
      pageNode['publisher'] = { '@id': `${SITE_URL}/#organization` };
    } else if (params.type === 'product') {
      pageNode['brand'] = { '@type': 'Brand', name: SITE_NAME };
      pageNode['image'] = params.image;
    } else if (params.type === 'service') {
      pageNode['provider'] = { '@id': `${SITE_URL}/#organization` };
    }

    const payload = {
      '@context': 'https://schema.org',
      '@graph': [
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
          inLanguage: this.currentLang,
        },
        pageNode,
      ],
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
