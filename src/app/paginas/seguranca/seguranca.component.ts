import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { MenuComponent } from '../../layout/menu/menu.component';
import { RodapeComponent } from '../../layout/rodape/rodape.component';
import {
  ThreatReportLang,
  ThreatReportPopupComponent,
} from '../../layout/threat-report-popup/threat-report-popup.component';

export type SecurityIconKey = 'cleanpipe' | 'origin' | 'waf' | 'dns';

export interface SecurityMetric {
  readonly id: string;
  readonly valueKey: string;
  readonly labelKey: string;
  readonly detailKey: string;
}

export interface SecurityServiceCard {
  readonly id: string;
  readonly icon: SecurityIconKey;
  readonly layerBadgeKey: string;
  readonly titleKey: string;
  readonly taglineKey: string;
  readonly descriptionKey: string;
  readonly capabilityKeys: readonly string[];
  readonly idealForKeys: readonly string[];
  readonly highlightKey: string;
  readonly route: string;
  readonly ctaKey: string;
}

export interface DefenseStep {
  readonly step: string;
  readonly titleKey: string;
  readonly layerKey: string;
  readonly summaryKey: string;
  readonly route: string;
}

@Component({
  selector: 'app-seguranca',
  standalone: true,
  imports: [RouterLink, TranslatePipe, MenuComponent, RodapeComponent, ThreatReportPopupComponent],
  templateUrl: './seguranca.component.html',
  styleUrl: './seguranca.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SegurancaComponent implements OnInit, OnDestroy {
  @ViewChild(ThreatReportPopupComponent)
  private threatReportPopup?: ThreatReportPopupComponent;

  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);

  readonly slideIndices = [0, 1] as const;
  readonly slideLabelKeys: readonly string[] = [
    'security.hero.slide1.label',
    'security.hero.slide2.label',
  ];
  readonly slideDurationsMs: readonly number[] = [8000, 8000];
  readonly activeSlide = signal(0);
  readonly isHeroPaused = signal(false);

  private autoplayTimer: ReturnType<typeof setTimeout> | null = null;
  private touchStartX: number | null = null;
  private touchStartY: number | null = null;
  private visibilityHandler: (() => void) | null = null;

  readonly reportTrustKeys: readonly string[] = [
    'security.hero.slide1.trust1',
    'security.hero.slide1.trust2',
    'security.hero.slide1.trust3',
  ];

  readonly suiteTrustKeys: readonly string[] = [
    'security.hero.slide2.trust1',
    'security.hero.slide2.trust2',
    'security.hero.slide2.trust3',
  ];

  readonly metrics: readonly SecurityMetric[] = [
    {
      id: 'm1',
      valueKey: 'security.metrics.m1.value',
      labelKey: 'security.metrics.m1.label',
      detailKey: 'security.metrics.m1.detail',
    },
    {
      id: 'm2',
      valueKey: 'security.metrics.m2.value',
      labelKey: 'security.metrics.m2.label',
      detailKey: 'security.metrics.m2.detail',
    },
    {
      id: 'm3',
      valueKey: 'security.metrics.m3.value',
      labelKey: 'security.metrics.m3.label',
      detailKey: 'security.metrics.m3.detail',
    },
    {
      id: 'm4',
      valueKey: 'security.metrics.m4.value',
      labelKey: 'security.metrics.m4.label',
      detailKey: 'security.metrics.m4.detail',
    },
  ];

  readonly securityServices: readonly SecurityServiceCard[] = [
    {
      id: 'cleanpipe',
      icon: 'cleanpipe',
      layerBadgeKey: 'security.services.cleanpipe.layerBadge',
      titleKey: 'security.services.cleanpipe.title',
      taglineKey: 'security.services.cleanpipe.tagline',
      descriptionKey: 'security.services.cleanpipe.description',
      capabilityKeys: [
        'security.services.cleanpipe.cap1',
        'security.services.cleanpipe.cap2',
        'security.services.cleanpipe.cap3',
        'security.services.cleanpipe.cap4',
      ],
      idealForKeys: [
        'security.services.cleanpipe.ideal1',
        'security.services.cleanpipe.ideal2',
        'security.services.cleanpipe.ideal3',
        'security.services.cleanpipe.ideal4',
      ],
      highlightKey: 'security.services.cleanpipe.highlight',
      route: '/product/cleanpipe_-_anti-ddos',
      ctaKey: 'security.services.cleanpipe.cta',
    },
    {
      id: 'origin',
      icon: 'origin',
      layerBadgeKey: 'security.services.origin.layerBadge',
      titleKey: 'security.services.origin.title',
      taglineKey: 'security.services.origin.tagline',
      descriptionKey: 'security.services.origin.description',
      capabilityKeys: [
        'security.services.origin.cap1',
        'security.services.origin.cap2',
        'security.services.origin.cap3',
        'security.services.origin.cap4',
      ],
      idealForKeys: [
        'security.services.origin.ideal1',
        'security.services.origin.ideal2',
        'security.services.origin.ideal3',
        'security.services.origin.ideal4',
      ],
      highlightKey: 'security.services.origin.highlight',
      route: '/product/origin_protection_-_anti-ddos',
      ctaKey: 'security.services.origin.cta',
    },
    {
      id: 'application',
      icon: 'waf',
      layerBadgeKey: 'security.services.application.layerBadge',
      titleKey: 'security.services.application.title',
      taglineKey: 'security.services.application.tagline',
      descriptionKey: 'security.services.application.description',
      capabilityKeys: [
        'security.services.application.cap1',
        'security.services.application.cap2',
        'security.services.application.cap3',
        'security.services.application.cap4',
      ],
      idealForKeys: [
        'security.services.application.ideal1',
        'security.services.application.ideal2',
        'security.services.application.ideal3',
        'security.services.application.ideal4',
      ],
      highlightKey: 'security.services.application.highlight',
      route: '/product/application_protection_service',
      ctaKey: 'security.services.application.cta',
    },
    {
      id: 'dns',
      icon: 'dns',
      layerBadgeKey: 'security.services.dns.layerBadge',
      titleKey: 'security.services.dns.title',
      taglineKey: 'security.services.dns.tagline',
      descriptionKey: 'security.services.dns.description',
      capabilityKeys: [
        'security.services.dns.cap1',
        'security.services.dns.cap2',
        'security.services.dns.cap3',
        'security.services.dns.cap4',
      ],
      idealForKeys: [
        'security.services.dns.ideal1',
        'security.services.dns.ideal2',
        'security.services.dns.ideal3',
        'security.services.dns.ideal4',
      ],
      highlightKey: 'security.services.dns.highlight',
      route: '/product/dns_protection_service',
      ctaKey: 'security.services.dns.cta',
    },
  ];

  readonly reportHighlightKeys: readonly string[] = [
    'security.reportCard.point1',
    'security.reportCard.point2',
    'security.reportCard.point3',
  ];

  readonly defenseSteps: readonly DefenseStep[] = [
    {
      step: '01',
      titleKey: 'security.depth.s1.title',
      layerKey: 'security.depth.s1.layer',
      summaryKey: 'security.depth.s1.summary',
      route: '/product/dns_protection_service',
    },
    {
      step: '02',
      titleKey: 'security.depth.s2.title',
      layerKey: 'security.depth.s2.layer',
      summaryKey: 'security.depth.s2.summary',
      route: '/product/cleanpipe_-_anti-ddos',
    },
    {
      step: '03',
      titleKey: 'security.depth.s3.title',
      layerKey: 'security.depth.s3.layer',
      summaryKey: 'security.depth.s3.summary',
      route: '/product/origin_protection_-_anti-ddos',
    },
    {
      step: '04',
      titleKey: 'security.depth.s4.title',
      layerKey: 'security.depth.s4.layer',
      summaryKey: 'security.depth.s4.summary',
      route: '/product/application_protection_service',
    },
  ];

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.visibilityHandler = () => {
      if (this.document.hidden) {
        this.clearAutoplayTimer();
      } else if (!this.isHeroPaused()) {
        this.scheduleNextSlide();
      }
    };
    this.document.addEventListener('visibilitychange', this.visibilityHandler);
    this.scheduleNextSlide();
  }

  ngOnDestroy(): void {
    this.clearAutoplayTimer();
    if (this.visibilityHandler && isPlatformBrowser(this.platformId)) {
      this.document.removeEventListener('visibilitychange', this.visibilityHandler);
      this.visibilityHandler = null;
    }
  }

  goToSlide(index: number): void {
    const total = this.slideIndices.length;
    const normalized = ((index % total) + total) % total;
    this.activeSlide.set(normalized);
    if (!this.isHeroPaused()) {
      this.scheduleNextSlide();
    }
  }

  nextSlide(): void {
    this.goToSlide(this.activeSlide() + 1);
  }

  prevSlide(): void {
    this.goToSlide(this.activeSlide() - 1);
  }

  onHeroPointerEnter(event: PointerEvent): void {
    if (event.pointerType !== 'mouse') return;
    this.isHeroPaused.set(true);
    this.clearAutoplayTimer();
  }

  onHeroPointerLeave(event: PointerEvent): void {
    if (event.pointerType !== 'mouse') return;
    this.isHeroPaused.set(false);
    this.scheduleNextSlide();
  }

  onHeroKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.nextSlide();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.prevSlide();
    }
  }

  onTouchStart(event: TouchEvent): void {
    const touch = event.touches[0];
    if (!touch) return;
    this.touchStartX = touch.clientX;
    this.touchStartY = touch.clientY;
  }

  onTouchEnd(event: TouchEvent): void {
    if (this.touchStartX === null || this.touchStartY === null) return;
    const touch = event.changedTouches[0];
    if (touch) {
      const dx = touch.clientX - this.touchStartX;
      const dy = touch.clientY - this.touchStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) {
          this.nextSlide();
        } else {
          this.prevSlide();
        }
      }
    }
    this.touchStartX = null;
    this.touchStartY = null;
  }

  openThreatReportPopup(source: string, lang: ThreatReportLang = 'pt'): void {
    this.threatReportPopup?.open(source, lang);
  }

  private scheduleNextSlide(): void {
    this.clearAutoplayTimer();
    if (!isPlatformBrowser(this.platformId) || this.document.hidden) {
      return;
    }
    const duration = this.slideDurationsMs[this.activeSlide()] ?? 8000;
    this.autoplayTimer = setTimeout(() => {
      this.autoplayTimer = null;
      if (!this.isHeroPaused() && !this.document.hidden) {
        this.goToSlide(this.activeSlide() + 1);
      }
    }, duration);
  }

  private clearAutoplayTimer(): void {
    if (this.autoplayTimer !== null) {
      clearTimeout(this.autoplayTimer);
      this.autoplayTimer = null;
    }
  }
}
