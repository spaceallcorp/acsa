import { Component, ElementRef, OnDestroy, ViewChild, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { MenuComponent } from '../../layout/menu/menu.component';
import { RodapeComponent } from '../../layout/rodape/rodape.component';
import { CaracteristicasComponent } from '../../layout/caracteristicas/caracteristicas.component';

export type PillarId = 'all' | 'quality' | 'privacy' | 'security';

export interface IsoCertification {
  readonly id: string;
  readonly code: string;
  readonly pillarId: Exclude<PillarId, 'all'>;
  readonly pillarTitleKey: string;
  readonly badge: string;
  readonly slides: readonly string[];
}

export interface IsoPillar {
  readonly id: Exclude<PillarId, 'all'>;
  readonly titleKey: string;
  readonly icon: 'quality' | 'privacy' | 'security';
  readonly certs: readonly IsoCertification[];
}

export interface AssetBadge {
  readonly id: string;
  readonly name: string;
  readonly src: string;
}

@Component({
  selector: 'app-trust-center',
  imports: [RouterLink, MenuComponent, RodapeComponent, CaracteristicasComponent, TranslatePipe],
  templateUrl: './trust-center.component.html',
  styleUrl: './trust-center.component.css'
})
export class TrustCenterComponent implements OnDestroy {
  private readonly translate = inject(TranslateService);

  @ViewChild('isoDialog') private isoDialog?: ElementRef<HTMLDialogElement>;

  readonly activePillar = signal<PillarId>('all');
  readonly selectedCert = signal<IsoCertification | null>(null);
  readonly activeSlideIndex = signal<number>(0);

  readonly pillars: readonly IsoPillar[] = [
    {
      id: 'quality',
      titleKey: 'qualidade_titulo',
      icon: 'quality',
      certs: [
        {
          id: 'iso-9001',
          code: 'ISO 9001',
          pillarId: 'quality',
          pillarTitleKey: 'qualidade_titulo',
          badge: '/img/iso/iso9001.png',
          slides: [
            '/img/iso/description/ISO-9001_01.png',
            '/img/iso/description/ISO-9001_02.webp'
          ]
        },
        {
          id: 'iso-37001',
          code: 'ISO 37001',
          pillarId: 'quality',
          pillarTitleKey: 'qualidade_titulo',
          badge: '/img/iso/iso37001.png',
          slides: [
            '/img/iso/description/ISO-37001_01.webp',
            '/img/iso/description/ISO-37001_02.webp'
          ]
        }
      ]
    },
    {
      id: 'privacy',
      titleKey: 'proteccao_dados',
      icon: 'privacy',
      certs: [
        {
          id: 'iso-27701',
          code: 'ISO 27701',
          pillarId: 'privacy',
          pillarTitleKey: 'proteccao_dados',
          badge: '/img/iso/iso27701.png',
          slides: [
            '/img/iso/description/ISO-27701_01.webp',
            '/img/iso/description/ISO-27701_02.webp'
          ]
        },
        {
          id: 'iso-27018',
          code: 'ISO 27018',
          pillarId: 'privacy',
          pillarTitleKey: 'proteccao_dados',
          badge: '/img/iso/iso27018.png',
          slides: [
            '/img/iso/description/ISO-27018_01.webp',
            '/img/iso/description/ISO-27018_02.png'
          ]
        }
      ]
    },
    {
      id: 'security',
      titleKey: 'seguranca_titulo',
      icon: 'security',
      certs: [
        {
          id: 'iso-27001',
          code: 'ISO 27001',
          pillarId: 'security',
          pillarTitleKey: 'seguranca_titulo',
          badge: '/img/iso/iso27001.png',
          slides: [
            '/img/iso/description/ISO-27001_01.webp',
            '/img/iso/description/ISO-27001_02.webp'
          ]
        },
        {
          id: 'iso-20000',
          code: 'ISO 20000',
          pillarId: 'security',
          pillarTitleKey: 'seguranca_titulo',
          badge: '/img/iso/iso20000.png',
          slides: [
            '/img/iso/description/ISO-20000_01.png',
            '/img/iso/description/ISO-20000_02.webp'
          ]
        }
      ]
    }
  ];

  readonly visiblePillars = computed(() => {
    const filter = this.activePillar();
    return filter === 'all' ? this.pillars : this.pillars.filter(p => p.id === filter);
  });

  readonly partnerCerts: readonly AssetBadge[] = [
    { id: 'agence-numerique', name: 'Agence du Numérique en Santé', src: '/img/cert-parceiros/agence-numerique.webp' },
    { id: 'aicpa', name: 'AICPA SOC', src: '/img/cert-parceiros/aicpa.webp' },
    { id: 'aicpa1', name: 'AICPA SOC 2', src: '/img/cert-parceiros/aicpa1.webp' },
    { id: 'csa', name: 'Cloud Security Alliance', src: '/img/cert-parceiros/cloud-sercurity-alliance.webp' },
    { id: 'cyber-essentials', name: 'Cyber Essentials', src: '/img/cert-parceiros/cyber-essentials.webp' },
    { id: 'ens', name: 'Esquema Nacional de Seguridad (ENS)', src: '/img/cert-parceiros/ens.webp' },
    { id: 'eu-gdpr', name: 'EU GDPR', src: '/img/cert-parceiros/eu-gdpr.webp' },
    { id: 'hipaa', name: 'HIPAA Compliance', src: '/img/cert-parceiros/hipaa.webp' },
    { id: 'irap', name: 'IRAP Assessment', src: '/img/cert-parceiros/irap.webp' },
    { id: 'it', name: 'IT Security Standard', src: '/img/cert-parceiros/it.webp' },
    { id: 'nen-7510', name: 'NEN 7510', src: '/img/cert-parceiros/nen-7510.webp' },
    { id: 'part-iso2', name: 'Partner ISO Certification 1', src: '/img/cert-parceiros/part-iso2.webp' },
    { id: 'part-iso3', name: 'Partner ISO Certification 2', src: '/img/cert-parceiros/part-iso3.webp' },
    { id: 'part-iso4', name: 'Partner ISO Certification 3', src: '/img/cert-parceiros/part-iso4.webp' },
    { id: 'partner-iso', name: 'Partner ISO Certification 4', src: '/img/cert-parceiros/partner-iso.webp' }
  ];

  readonly awards: readonly AssetBadge[] = [
    { id: 'aicep', name: 'AICEP', src: '/img/premios/aicep.png' },
    { id: 'capacity-carrier', name: 'Capacity Global Carrier Awards', src: '/img/premios/capacity-carrier.png' },
    { id: 'gmb', name: 'Global Brands Magazine', src: '/img/premios/gmb.png' },
    { id: 'momento', name: 'Momento Editorial', src: '/img/premios/momento.png' },
    { id: 'tmt', name: 'TMT Finance', src: '/img/premios/tmt.png' },
    { id: 'vertiv', name: 'Vertiv', src: '/img/premios/vertiv.png' },
    { id: 'caida', name: 'CAIDA ASRank #1 Africa', src: '/img/premios/caida.png' },
    { id: 'caida-2', name: 'CAIDA ASRank Global', src: '/img/premios/caida-2.png' }
  ];

  constructor() {
    this.translate.setDefaultLang('pt');
    this.translate.use(this.translate.currentLang || 'pt');
  }

  selectPillar(pillar: PillarId): void {
    this.activePillar.set(pillar);
  }

  scrollToSection(sectionId: string): void {
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  openCertModal(cert: IsoCertification): void {
    this.selectedCert.set(cert);
    this.activeSlideIndex.set(0);

    const dialog = this.isoDialog?.nativeElement;
    if (dialog && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    }
  }

  closeCertModal(): void {
    const dialog = this.isoDialog?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    } else {
      this.onDialogClosed();
    }
  }

  onDialogClosed(): void {
    this.selectedCert.set(null);
    this.activeSlideIndex.set(0);
    document.body.style.overflow = '';
  }

  onBackdropClick(event: MouseEvent): void {
    const dialog = this.isoDialog?.nativeElement;
    if (dialog && event.target === dialog) {
      dialog.close();
    }
  }

  onDialogKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.nextSlide();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.prevSlide();
    }
  }

  prevSlide(): void {
    const cert = this.selectedCert();
    if (!cert) return;
    const len = cert.slides.length;
    this.activeSlideIndex.set((this.activeSlideIndex() - 1 + len) % len);
  }

  nextSlide(): void {
    const cert = this.selectedCert();
    if (!cert) return;
    const len = cert.slides.length;
    this.activeSlideIndex.set((this.activeSlideIndex() + 1) % len);
  }

  goToSlide(index: number): void {
    const cert = this.selectedCert();
    if (!cert || index < 0 || index >= cert.slides.length) return;
    this.activeSlideIndex.set(index);
  }

  useLanguage(language: string): void {
    this.translate.use(language);
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }
}
