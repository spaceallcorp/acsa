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
import { MenuComponent } from '../../layout/menu/menu.component';
import { RodapeComponent } from '../../layout/rodape/rodape.component';
import {
  ThreatReportLang,
  ThreatReportPopupComponent,
} from '../../layout/threat-report-popup/threat-report-popup.component';

export type SecurityIconKey = 'cleanpipe' | 'origin' | 'waf' | 'dns';

export interface SecurityMetric {
  readonly value: string;
  readonly label: string;
  readonly detail: string;
}

export interface SecurityServiceCard {
  readonly id: string;
  readonly icon: SecurityIconKey;
  readonly layerBadge: string;
  readonly title: string;
  readonly tagline: string;
  readonly description: string;
  readonly capabilities: readonly string[];
  readonly idealFor: readonly string[];
  readonly highlight: string;
  readonly route: string;
  readonly ctaLabel: string;
}

export interface DefenseStep {
  readonly step: string;
  readonly title: string;
  readonly layer: string;
  readonly summary: string;
  readonly route: string;
}

@Component({
  selector: 'app-seguranca',
  standalone: true,
  imports: [RouterLink, MenuComponent, RodapeComponent, ThreatReportPopupComponent],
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
  readonly slideLabels: readonly string[] = ['Threat Report 2026', 'Security Suite'];
  readonly slideDurationsMs: readonly number[] = [8000, 8000];
  readonly activeSlide = signal(0);
  readonly isHeroPaused = signal(false);

  private autoplayTimer: ReturnType<typeof setTimeout> | null = null;
  private touchStartX: number | null = null;
  private touchStartY: number | null = null;
  private visibilityHandler: (() => void) | null = null;

  readonly reportTrustPoints: readonly string[] = [
    'Real Atlantic & African Backbone Telemetry',
    '2026 DDoS Attack Vector & Volume Benchmarks',
    'Actionable Playbooks for ISPs & Enterprises',
  ];

  readonly suiteTrustPoints: readonly string[] = [
    'Carrier-Grade Scrubbing Centers',
    '24/7/365 Security Operations Support',
    'Zero On-Premises Hardware Footprint',
  ];

  readonly metrics: readonly SecurityMetric[] = [
    {
      value: '4 Layers',
      label: 'Defense-in-Depth Suite',
      detail: 'Network, origin, application & DNS protection',
    },
    {
      value: '24/7/365',
      label: 'SOC Oversight',
      detail: 'Continuous monitoring and rapid incident response',
    },
    {
      value: 'Always-On',
      label: 'DDoS Scrubbing',
      detail: 'Sub-minute mitigation at the carrier backbone',
    },
    {
      value: 'Anycast',
      label: 'Resilient DNS',
      detail: 'Global distributed resolution with DNSSEC',
    },
  ];

  readonly securityServices: readonly SecurityServiceCard[] = [
    {
      id: 'cleanpipe',
      icon: 'cleanpipe',
      layerBadge: 'L3/L4 · Backbone',
      title: 'Clean Pipe - Anti-DDoS',
      tagline: 'Real-time volumetric & protocol scrubbing directly on the backbone',
      description:
        'Continuously inspects inbound network traffic inside Angola Cables scrubbing centers, removing malicious floods before they saturate your links and forwarding only clean traffic.',
      capabilities: [
        'Always-on and on-demand BGP / FlowSpec mitigation',
        'Multi-terabit absorption of SYN, UDP, DNS & NTP floods',
        'Native integration with IP Transit and DIA circuits',
        'Detailed incident telemetry and 24/7 SOC engineering support',
      ],
      idealFor: ['ISPs & Carriers', 'Banking & Payments', 'Government', 'Energy'],
      highlight: 'Stops volumetric DDoS floods upstream with minimal latency impact on legitimate traffic.',
      route: '/product/cleanpipe_-_anti-ddos',
      ctaLabel: 'Explore Clean Pipe',
    },
    {
      id: 'origin',
      icon: 'origin',
      layerBadge: 'L3/L4 · Origin',
      title: 'Origin Protection',
      tagline: 'Shield origin servers and critical IPs from direct-to-origin attacks',
      description:
        'Prevents attackers from bypassing CDN or reverse-proxy layers to overwhelm origin infrastructure directly, enforcing clean validated forwarding tunnels 24/7.',
      capabilities: [
        'Origin IP masking and strict allowlist access enforcement',
        'Continuous anomalous packet filtering protecting origin bandwidth',
        'Clean traffic delivery via GRE tunnel or private interconnect',
        'Compatible with on-premises servers and hybrid cloud workloads',
      ],
      idealFor: ['Digital Banking', 'E-commerce', 'SaaS Platforms', 'Enterprise APIs'],
      highlight: 'Keeps core portals and origin servers unreachable to direct IP saturation attacks.',
      route: '/product/origin_protection_-_anti-ddos',
      ctaLabel: 'Explore Origin Protection',
    },
    {
      id: 'application',
      icon: 'waf',
      layerBadge: 'WAF / L7',
      title: 'Application Protection',
      tagline: 'Managed Web Application Firewall & API security for Layer 7',
      description:
        'Deep HTTP/HTTPS inspection that blocks OWASP Top 10 exploits, malicious bots, credential stuffing, and abusive API spikes before requests reach your application stack.',
      capabilities: [
        'Continuous OWASP Top 10 & zero-day virtual patching rules',
        'Automated bot mitigation and credential-stuffing defense',
        'Granular rate limiting for REST and GraphQL API endpoints',
        'Forensic audit logs supporting PCI-DSS & ISO 27001 readiness',
      ],
      idealFor: ['Fintech & Banking', 'E-commerce', 'Public Portals', 'Mobile APIs'],
      highlight: 'Shrinks zero-day exposure windows with managed edge WAF rules and bot controls.',
      route: '/product/application_protection_service',
      ctaLabel: 'Explore Application Protection',
    },
    {
      id: 'dns',
      icon: 'dns',
      layerBadge: 'DNS · Anycast',
      title: 'DNS Protection',
      tagline: 'High-availability Anycast authoritative DNS hardened against hijacking',
      description:
        'Protects domain resolution uptime across a resilient global Anycast constellation that absorbs NXDOMAIN storms, reflection floods, and cache-poisoning attempts.',
      capabilities: [
        'Global Anycast routing to the closest healthy resolution node',
        'Native DNSSEC cryptographic signing against spoofing',
        'Granular query rate limiting against DNS flood waves',
        'Full IPv6 (AAAA), ALIAS, CNAME flattening & auto-failover',
      ],
      idealFor: ['Mission-Critical Portals', 'Financial Services', 'Telecom', 'Enterprises'],
      highlight: 'Preserves fast, authenticated domain resolution even during regional attack waves.',
      route: '/product/dns_protection_service',
      ctaLabel: 'Explore DNS Protection',
    },
  ];

  readonly reportHighlights: readonly string[] = [
    'Breakdown of the largest L3/L4 and L7 DDoS campaigns observed across Africa and the South Atlantic.',
    'Emerging attack automation, multi-vector bursts, and API-targeting patterns shaping 2026.',
    'Practical multi-layer defense roadmap for network operators, financial institutions, and enterprises.',
  ];

  readonly defenseSteps: readonly DefenseStep[] = [
    {
      step: '01',
      title: 'DNS Protection',
      layer: 'Edge Resolution',
      summary: 'Authenticate domain lookups and absorb DNS floods across Anycast nodes.',
      route: '/product/dns_protection_service',
    },
    {
      step: '02',
      title: 'Clean Pipe - Anti-DDoS',
      layer: 'Backbone L3/L4',
      summary: 'Scrub volumetric and protocol-level floods upstream before link saturation.',
      route: '/product/cleanpipe_-_anti-ddos',
    },
    {
      step: '03',
      title: 'Origin Protection',
      layer: 'Origin Shield',
      summary: 'Mask real origin IPs and forward only clean, validated traffic tunnels.',
      route: '/product/origin_protection_-_anti-ddos',
    },
    {
      step: '04',
      title: 'Application Protection',
      layer: 'WAF / Layer 7',
      summary: 'Inspect HTTP/HTTPS payloads to stop OWASP exploits, bots, and API abuse.',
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
