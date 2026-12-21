import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { catchError, of, take } from 'rxjs';
import { Produto, ProdutoMetric } from '../../models/products.model';
import { ProductService } from '../../services/product.service';

export interface FeaturedService {
  readonly id: string;
  readonly alt: string;
  readonly bgImage: string;
  readonly logo: string;
  readonly titleKey: string;
  readonly descKey: string;
  readonly ctaKey: string;
  readonly routerLink?: string;
  readonly href?: string;
  readonly openInNewTab?: boolean;
}

export interface SolutionItem {
  readonly id: string;
  readonly productId?: string;
  readonly image: string;
  readonly imagePosition?: string;
  readonly titleKey: string;
  readonly descKey: string;
  readonly longDescKey?: string;
  readonly fallbackMetrics: readonly ProdutoMetric[];
  readonly fallbackFeatures?: readonly string[];
  readonly guideUrl?: string;
  readonly routerLink?: string;
  readonly href?: string;
  readonly openInNewTab?: boolean;
}

export interface SolutionTab {
  readonly id: string;
  readonly labelKey: string;
  readonly items: readonly SolutionItem[];
}

export interface EnrichedSpotlight {
  readonly item: SolutionItem;
  readonly description: string;
  readonly descriptionKey: string;
  readonly metrics: readonly ProdutoMetric[];
  readonly features: readonly string[];
  readonly guideUrl: string;
}

@Component({
  selector: 'app-servicos',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './servicos.component.html',
  styleUrl: './servicos.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicosComponent implements AfterViewInit {
  private readonly translate = inject(TranslateService);
  private readonly productService = inject(ProductService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  @ViewChild('featuredBand') private featuredBand?: ElementRef<HTMLElement>;

  private lastScrollAt = 0;
  private hoverTimer: ReturnType<typeof setTimeout> | null = null;
  private preloadTimer: ReturnType<typeof setTimeout> | null = null;
  private readonly preloadingImages = new Set<string>();

  readonly featuredServices: readonly FeaturedService[] = [
    {
      id: 'shields2africa',
      alt: 'Shields2Africa',
      bgImage: 'img/shieldsbg.webp',
      logo: 'img/shields2africa_logo.png',
      titleKey: 'sec_title',
      descKey: 'shields2africa_descricao',
      ctaKey: 'saiba.mais',
      routerLink: '/product/shields2africa',
      openInNewTab: true,
    },
    {
      id: 'go4ai',
      alt: 'Go4AI',
      bgImage: 'img/gpus.webp',
      logo: 'img/go4aibrand-branco-assinatura.png',
      titleKey: 'ai.infra',
      descKey: 'ai.desc',
      ctaKey: 'get.started',
      href: 'https://go4ai.io',
      openInNewTab: true,
    },
    {
      id: 'clouds2africa',
      alt: 'Clouds2Africa',
      bgImage: 'img/cloud-soberana.webp',
      logo: 'img/clouds-banner.png',
      titleKey: 'infra2.title',
      descKey: 'cloud.desc',
      ctaKey: 'get.started',
      href: 'https://clouds2africa.com',
      openInNewTab: true,
    },
  ];

  readonly solutionTabs: readonly SolutionTab[] = [
    {
      id: 'wholesale',
      labelKey: 'wholesale.solutions',
      items: [
        {
          id: 'ipt',
          productId: 'ip_transit',
          image: 'img/banner-iptransit-fix-2.webp',
          titleKey: 'ipt',
          descKey: 'ipt.desc',
          longDescKey: 'ip_transit_descricao',
          guideUrl: 'https://angolacables.rds.land/conectividade_ac',
          fallbackMetrics: [
            { value: 'AS37468', title: 'Global Backbone' },
            { value: 'IPv4 / v6', title: 'Dual-Stack BGP' },
            { value: '99.99%', title: 'Network SLA' },
          ],
          fallbackFeatures: [
            'SACS, MONET & WACS subsea routes',
            'Full, Partial & Default BGP routing + FlowSpec',
            '24x7 NOC & direct Tier-1 / CDN peering',
          ],
          routerLink: '/product/ip_transit',
          openInNewTab: true,
        },
        {
          id: 'iplc',
          productId: 'international_private_leased_circuit',
          image: 'img/iptransit.webp',
          titleKey: 'iplc',
          descKey: 'iplc.desc',
          longDescKey: 'transporte_descricao',
          guideUrl: 'https://angolacables.rds.land/conectividade_ac',
          fallbackMetrics: [
            { value: 'L1 / L2', title: 'Point-to-Point' },
            { value: '4 Continents', title: 'Global Reach' },
            { value: 'Dedicated', title: 'Low Latency' },
          ],
          fallbackFeatures: [
            'Dedicated uncontended submarine capacity',
            'Protected multi-cable Atlantic diversity',
            'Scalable from 1G to 100G+ wavelengths',
          ],
          routerLink: '/product/international_private_leased_circuit',
        },
        {
          id: 'remote-peering',
          productId: 'remote_peering',
          image: 'img/peering.webp',
          titleKey: 'remote.peering',
          descKey: 'remote-peering.desc',
          longDescKey: 'remote_peering_descricao',
          guideUrl: 'https://angolacables.rds.land/conectividade_ac',
          fallbackMetrics: [
            { value: '30+ IXPs', title: 'Global Exchanges' },
            { value: 'Zero CapEx', title: 'No Local PoP' },
            { value: 'Direct', title: 'CDN & Cloud Peering' },
          ],
          fallbackFeatures: [
            'Remote access to LINX, DE-CIX, IX.br & ANGONIX',
            'Reduced international transit costs & hops',
            'Single cross-connect to multiple IXPs',
          ],
          routerLink: '/product/remote_peering',
        },
        {
          id: 'gdi',
          productId: 'global_data_center_interconnection_gdi',
          image: 'img/datacenter.jpeg',
          titleKey: 'gdi',
          descKey: 'gdi.desc',
          longDescKey: 'global_data_center_interconnection_card_descricao',
          guideUrl: 'https://angolacables.rds.land/conectividade_ac',
          fallbackMetrics: [
            { value: 'Multipoint', title: 'DC-to-DC Fabric' },
            { value: 'Private L2', title: 'Isolated Traffic' },
            { value: '24x7', title: 'Proactive NOC' },
          ],
          fallbackFeatures: [
            'High-capacity private interconnection between PoPs',
            'Ideal for replication, DR & hybrid workloads',
            'End-to-end SLA with deterministic latency',
          ],
          routerLink: '/product/global_data_center_interconnection_gdi',
        },
      ],
    },
    {
      id: 'corporate',
      labelKey: 'corporate.solutions',
      items: [
        {
          id: 'dia',
          productId: 'direct_internet_access_dia',
          image: 'img/dia.jpg',
          titleKey: 'dia',
          descKey: 'dia.desc',
          longDescKey: 'dia_descricao',
          guideUrl: 'https://angolacables.rds.land/conectividade_ac',
          fallbackMetrics: [
            { value: '1:1', title: 'Symmetric Bandwidth' },
            { value: '99.9%', title: 'Guaranteed SLA' },
            { value: '24x7', title: 'Enterprise Support' },
          ],
          fallbackFeatures: [
            'Dedicated unshared enterprise internet access',
            'Static IPv4/IPv6 blocks & optional DDoS mitigation',
            'Direct routing to global clouds & content hubs',
          ],
          routerLink: '/product/direct_internet_access_dia',
        },
        {
          id: 'mpls',
          productId: 'mpls',
          image: 'img/virtualizacao.jpeg',
          titleKey: 'mpls',
          descKey: 'mpls.desc',
          guideUrl: 'https://angolacables.rds.land/conectividade_ac',
          fallbackMetrics: [
            { value: 'QoS', title: 'Traffic Priority' },
            { value: 'Private WAN', title: 'Multi-Branch' },
            { value: 'Encrypted', title: 'Enterprise Core' },
          ],
          fallbackFeatures: [
            'Secure any-to-any corporate branch interconnection',
            'Class-of-Service prioritization for voice, ERP & video',
            'Centralized monitoring & managed routing',
          ],
          href: 'https://angolacables.rds.land/conectividade_ac',
          openInNewTab: true,
        },
        {
          id: 'acloud',
          productId: 'acloud_connect',
          image: 'img/banner-cloud-2.webp',
          titleKey: 'acloud',
          descKey: 'acloud.desc',
          longDescKey: 'acloud_connect_descricao',
          guideUrl: 'https://angolacables.rds.land/conectividade_ac',
          fallbackMetrics: [
            { value: 'AWS · Azure', title: 'Direct Cloud On-Ramp' },
            { value: 'Private', title: 'No Public Internet' },
            { value: 'Low Jitter', title: 'Predictable Latency' },
          ],
          fallbackFeatures: [
            'Dedicated private paths to AWS, Azure, GCP & Oracle',
            'Lower cloud egress costs with consistent throughput',
            'Redundant multi-region enterprise connectivity',
          ],
          routerLink: '/product/acloud_connect',
        },
        {
          id: 'data-center',
          productId: 'colocation',
          image: 'img/datacenter-1.webp',
          titleKey: 'data-center',
          descKey: 'data-center.desc',
          longDescKey: 'angonap_card_descricao',
          guideUrl: 'https://angolacables.rds.land/conectividade_ac',
          fallbackMetrics: [
            { value: 'ANGONAP', title: 'Carrier-Neutral DC' },
            { value: 'ISO 27001', title: 'Security & Compliance' },
            { value: '24x7', title: 'Smart & Remote Hands' },
          ],
          fallbackFeatures: [
            'Carrier-neutral colocation in Luanda & Fortaleza',
            'Redundant power, precision cooling & biometric access',
            'Direct cross-connects to ANGONIX & subsea cables',
          ],
          routerLink: '/datacenter',
        },
      ],
    },
    {
      id: 'ict',
      labelKey: 'ict.solutions',
      items: [
        {
          id: 'cloud',
          productId: 'clouds2africa',
          image: 'img/clouds2africa-b.png',
          imagePosition: '50% 30%',
          titleKey: 'cloud',
          descKey: 'cloud.desc',
          longDescKey: 'clouds2africa_descricao',
          guideUrl: 'https://angolacables.rds.land/cloud',
          fallbackMetrics: [
            { value: '< 5 min', title: 'VM Provisioning' },
            { value: 'Sovereign', title: 'Local African Nodes' },
            { value: 'ISO 27001', title: 'Certified Security' },
          ],
          fallbackFeatures: [
            'Self-service compute, block storage & automated backup',
            'Local data residency with ultra-low regional latency',
            'Predictable local billing with zero CapEx',
          ],
          href: 'https://clouds2africa.com',
          openInNewTab: true,
        },
        {
          id: 'web-hosting',
          productId: 'host2africa',
          image: 'img/host2africa-b.png',
          imagePosition: '50% 30%',
          titleKey: 'web-hosting',
          descKey: 'web-hosting.desc',
          longDescKey: 'host2africa_descricao',
          guideUrl: 'https://angolacables.rds.land/cloud',
          fallbackMetrics: [
            { value: '99.9%', title: 'Uptime Guarantee' },
            { value: 'Local Edge', title: 'African Hosting' },
            { value: 'AI Builder', title: 'Fast Launch' },
          ],
          fallbackFeatures: [
            'High-availability web hosting, domains & business email',
            'Free SSL, automated backups & DDoS protection',
            'Instant AI site builder & scalable cloud plans',
          ],
          href: 'https://host2africa.com',
          openInNewTab: true,
        },
        {
          id: 'kubernetes',
          productId: 'managed_kubernetes',
          image: 'img/servicos/kubernetes.webp',
          imagePosition: '50% 50%',
          titleKey: 'kubernetes',
          descKey: 'kubernetes.desc',
          longDescKey: 'kubernetes_descricao',
          guideUrl: 'https://angolacables.rds.land/cloud',
          fallbackMetrics: [
            { value: 'Auto-Scale', title: 'Elastic Clusters' },
            { value: 'Multi-Cloud', title: 'Distributed Control' },
            { value: 'Managed', title: 'Zero-Ops Lifecycle' },
          ],
          fallbackFeatures: [
            'One-click Kubernetes cluster deployment & upgrades',
            'Automated failover, load balancing & persistent volumes',
            'Unified observability dashboard for DevOps teams',
          ],
          href: 'https://kubernetes.clouds2africa.com/',
          openInNewTab: true,
        },
        {
          id: 'ai',
          productId: 'go4ai',
          image: 'img/go4ai.png',
          imagePosition: '50% 26%',
          titleKey: 'ai',
          descKey: 'ai.desc',
          guideUrl: 'https://go4ai.io/',
          fallbackMetrics: [
            { value: 'GPU / NPU', title: 'On-Demand Compute' },
            { value: 'OpenAI API', title: 'Drop-in Compatible' },
            { value: 'Pay-As-You-Go', title: 'Hourly Billing' },
          ],
          fallbackFeatures: [
            'High-density GPU & NPU clusters for AI training & inference',
            'OpenAI-compatible endpoints without code refactoring',
            'Direct low-latency access over Angola Cables backbone',
          ],
          href: 'https://go4ai.io/',
          openInNewTab: true,
        },
      ],
    },
  ];

  readonly activeTabId = signal<string>(this.solutionTabs[0].id);
  readonly selectedItemIndex = signal<number>(0);
  readonly featuredInView = signal<boolean>(true);
  private readonly warmedImages = signal<ReadonlySet<string>>(
    new Set([this.solutionTabs[0].items[0].image])
  );
  private readonly currentLang = signal<string>(this.translate.currentLang || 'pt');
  private readonly productsById = signal<Map<string, Produto>>(new Map());

  readonly activeTabIndex = computed(() => {
    const idx = this.solutionTabs.findIndex((t) => t.id === this.activeTabId());
    return idx >= 0 ? idx : 0;
  });

  readonly activeTab = computed(() => this.solutionTabs[this.activeTabIndex()]);

  readonly activeItem = computed(() => {
    const items = this.activeTab().items;
    return items[this.selectedItemIndex()] ?? items[0];
  });

  readonly activeSpotlight = computed<EnrichedSpotlight>(() => {
    const item = this.activeItem();
    const prod = item.productId ? this.productsById().get(item.productId) : undefined;
    const lang = this.currentLang().toLowerCase();

    let liveDesc = '';
    if (prod) {
      if (lang.includes('pt') && prod.descriptionPT) {
        liveDesc = prod.descriptionPT;
      } else if (lang.includes('fr') && prod.descriptionFR) {
        liveDesc = prod.descriptionFR;
      } else {
        liveDesc = prod.description || prod.descriptionPT || '';
      }
      liveDesc = liveDesc.replace(/\\n/g, ' ').trim();
    }

    const metrics =
      prod?.metrics && prod.metrics.length > 0
        ? prod.metrics.slice(0, 3).map((m) => ({
            title: m.title,
            value: this.formatMetricValue(m.value, m.title),
          }))
        : item.fallbackMetrics;

    const features =
      prod?.features && prod.features.length > 0
        ? prod.features.slice(0, 3).map((f) => f.replace(/\\n/g, ' ').trim())
        : (item.fallbackFeatures ?? []);

    return {
      item,
      description: liveDesc,
      descriptionKey: item.longDescKey || item.descKey,
      metrics,
      features,
      guideUrl: prod?.productGuideUrl || item.guideUrl || '',
    };
  });

  constructor() {
    this.translate.onLangChange
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((evt) => this.currentLang.set(evt.lang));

    this.productService
      .getProducts()
      .pipe(
        take(1),
        catchError(() => of([] as Produto[])),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((products) => {
        const map = new Map<string, Produto>();
        for (const p of products) {
          if (p.id != null) {
            map.set(String(p.id), p);
          }
        }
        this.productsById.set(map);
      });

    if (this.isBrowser) {
      const onScroll = () => {
        this.lastScrollAt = performance.now();
        this.cancelPendingHover();
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        this.cancelPendingHover();
        if (this.preloadTimer) {
          clearTimeout(this.preloadTimer);
          this.preloadTimer = null;
        }
      });

      this.scheduleTabPreload(this.solutionTabs[0]);
    }
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser || !this.featuredBand || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          this.featuredInView.set(entry.isIntersecting);
        }
      },
      { rootMargin: '120px 0px' }
    );
    observer.observe(this.featuredBand.nativeElement);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }

  selectTab(tabId: string): void {
    this.cancelPendingHover();
    this.activeTabId.set(tabId);
    this.selectedItemIndex.set(0);
    const tab = this.solutionTabs.find((t) => t.id === tabId);
    if (tab) {
      this.markImageWarmed(tab.items[0].image);
      this.scheduleTabPreload(tab);
    }
  }

  selectItem(index: number): void {
    this.cancelPendingHover();
    if (this.selectedItemIndex() === index) {
      return;
    }
    this.selectedItemIndex.set(index);
    const item = this.activeTab().items[index];
    if (item) {
      this.markImageWarmed(item.image);
    }
  }

  onRowPointerEnter(index: number, event: PointerEvent): void {
    if (event.pointerType !== 'mouse') {
      return;
    }
    if (this.isBrowser && performance.now() - this.lastScrollAt < 220) {
      return;
    }
    if (this.selectedItemIndex() === index) {
      return;
    }
    this.cancelPendingHover();
    this.hoverTimer = setTimeout(() => {
      this.hoverTimer = null;
      if (!this.isBrowser || performance.now() - this.lastScrollAt >= 220) {
        this.selectItem(index);
      }
    }, 110);
  }

  cancelPendingHover(): void {
    if (this.hoverTimer) {
      clearTimeout(this.hoverTimer);
      this.hoverTimer = null;
    }
  }

  isImageWarmed(src: string): boolean {
    return this.warmedImages().has(src);
  }

  private markImageWarmed(src: string): void {
    if (this.warmedImages().has(src)) {
      return;
    }
    this.warmedImages.update((prev) => {
      const next = new Set(prev);
      next.add(src);
      return next;
    });
  }

  private scheduleTabPreload(tab: SolutionTab): void {
    if (!this.isBrowser || typeof Image === 'undefined') {
      return;
    }
    if (this.preloadTimer) {
      clearTimeout(this.preloadTimer);
    }
    this.preloadTimer = setTimeout(() => {
      this.preloadTimer = null;
      for (const item of tab.items) {
        if (this.warmedImages().has(item.image) || this.preloadingImages.has(item.image)) {
          continue;
        }
        this.preloadingImages.add(item.image);
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          this.preloadingImages.delete(item.image);
          this.markImageWarmed(item.image);
        };
        img.onerror = () => {
          this.preloadingImages.delete(item.image);
        };
        img.src = item.image;
      }
    }, 350);
  }

  useLanguage(language: string): void {
    this.translate.use(language);
  }

  private formatMetricValue(value?: string, title?: string): string {
    if (!value) return '—';
    const lower = (title || '').toLowerCase();
    const isPercent =
      (lower.includes('percent') ||
        lower.includes('%') ||
        lower.includes('taxa') ||
        lower.includes('uptime') ||
        lower.includes('rate') ||
        lower.includes('taux')) &&
      !value.includes('%');
    return isPercent ? `${value}%` : value;
  }
}
