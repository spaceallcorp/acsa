import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

export type CableId = 'global' | 'monet' | 'sacs' | 'wacs';
export type RegionId = 'america' | 'europe' | 'africa';

export interface CableSlide {
  readonly id: CableId;
  readonly mapSrc: string;
  readonly mapSrcset?: string;
  readonly thumbSrc: string;
  readonly titleKey: string;
  readonly fiberKey?: string;
}

export interface DataCenterGroup {
  readonly headingPrefix?: string;
  readonly items: readonly { readonly city: string; readonly facilities: string }[];
}

export interface BackhaulGroup {
  readonly headingPrefix?: string;
  readonly items: readonly { readonly route: string; readonly capacity: string; readonly pct: number }[];
}

export interface RegionData {
  readonly id: RegionId;
  readonly titleKey: string;
  readonly dataCenters: readonly DataCenterGroup[];
  readonly backhauls: readonly BackhaulGroup[];
}

@Component({
  selector: 'app-slider',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './slider.component.html',
  styleUrl: './slider.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SliderComponent implements AfterViewInit, OnDestroy {
  private readonly translate = inject(TranslateService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  @ViewChild('slideshowSection') private slideshowSection?: ElementRef<HTMLElement>;
  @ViewChild('cableDialog') private cableDialog?: ElementRef<HTMLDialogElement>;

  readonly activeIndex = signal(0);
  readonly activeModalId = signal<CableId | null>(null);
  readonly activeRegion = signal<RegionId>('america');
  readonly loadedSlides = signal<Record<number, boolean>>({});
  readonly inView = signal(true);
  private readonly warmedSlides = signal<ReadonlySet<number>>(new Set([0]));
  private preloadTimer: ReturnType<typeof setTimeout> | null = null;

  readonly slides: readonly CableSlide[] = [
    {
      id: 'global',
      mapSrc: '/img/mapas/angolacablesmapa-geral-032026.webp',
      mapSrcset:
        '/img/mapas/angolacablesmapa-geral-032026-800.webp 800w, /img/mapas/angolacablesmapa-geral-032026-1280.webp 1280w, /img/mapas/angolacablesmapa-geral-032026.webp 1920w',
      thumbSrc: '/img/buttons/global.webp',
      titleKey: 'GLOBAL_NETWORK_TITLE',
    },
    {
      id: 'monet',
      mapSrc: '/img/mapas/angolacablesmapa-MONET-032026.webp',
      thumbSrc: '/img/buttons/monet.webp',
      titleKey: 'MONET',
      fiberKey: 'MONET_FIBER',
    },
    {
      id: 'sacs',
      mapSrc: '/img/mapas/angolacablesmapa-SACS-032026.webp',
      thumbSrc: '/img/buttons/sacs.webp',
      titleKey: 'SACS',
      fiberKey: 'SACS_FIBER',
    },
    {
      id: 'wacs',
      mapSrc: '/img/mapas/angolacablesmapa-WACS-032026.webp',
      thumbSrc: '/img/buttons/wacs.webp',
      titleKey: 'WACS',
      fiberKey: 'WACS_FIBER',
    },
  ];

  readonly techKeys = ['SDH', 'EOSDH', 'ETHERNET'] as const;

  readonly regions: readonly RegionData[] = [
    {
      id: 'america',
      titleKey: 'AMERICA_TITLE',
      dataCenters: [
        {
          headingPrefix: 'USA — ',
          items: [
            { city: 'Miami', facilities: 'Equinix MIA1 & Equinix MIA3' },
            { city: 'New York', facilities: 'Digital Realty NYC1' },
            { city: 'Los Angeles', facilities: 'CoreSite LA1' },
          ],
        },
        {
          headingPrefix: 'Brazil — ',
          items: [
            { city: 'Fortaleza', facilities: 'AngoNAP, Ascenty, V.TAL' },
            { city: 'São Paulo', facilities: 'Ascenty SP2, Equinix SP2, SP3, SP4' },
            { city: 'Brasília', facilities: 'Elea, BSB2' },
            { city: 'Belo Horizonte', facilities: 'Sempre Telecom, CENTURY, SONDA' },
            { city: 'Rio de Janeiro', facilities: 'Equinix RJ2' },
            { city: 'Goiânia', facilities: 'Telgo, Telecom' },
            { city: 'Cuiabá', facilities: 'Avato' },
          ],
        },
      ],
      backhauls: [
        {
          headingPrefix: 'USA — ',
          items: [
            { route: 'New York - Miami MI1', capacity: '300 Gbps', pct: 75 },
            { route: 'New York - Miami MI3', capacity: '200 Gbps', pct: 50 },
            { route: 'Miami MI1 - Miami MI3', capacity: '200 Gbps', pct: 50 },
            { route: 'New York - Los Angeles', capacity: '100 Gbps', pct: 25 },
            { route: 'Los Angeles - Miami MI3', capacity: '100 Gbps', pct: 25 },
          ],
        },
        {
          headingPrefix: 'Brazil — ',
          items: [
            { route: 'Cuiabá - Goiânia', capacity: '400 Gbps', pct: 100 },
            { route: 'Brasília - São Paulo', capacity: '200 Gbps', pct: 50 },
            { route: 'São Paulo - Rio de Janeiro', capacity: '200 Gbps', pct: 50 },
            { route: 'Cuiabá - Brasília', capacity: '100 Gbps', pct: 25 },
            { route: 'Cuiabá - São Paulo', capacity: '100 Gbps', pct: 25 },
            { route: 'Goiânia - São Paulo', capacity: '100 Gbps', pct: 25 },
            { route: 'Goiânia - Brasília', capacity: '100 Gbps', pct: 25 },
            { route: 'São Paulo - Belo Horizonte', capacity: '100 Gbps', pct: 25 },
            { route: 'Belo Horizonte - Rio de Janeiro', capacity: '100 Gbps', pct: 25 },
          ],
        },
      ],
    },
    {
      id: 'europe',
      titleKey: 'EUROPE_TITLE',
      dataCenters: [
        {
          items: [
            { city: 'Lisbon', facilities: 'Equinix LS1' },
            { city: 'London', facilities: 'Equinix LD8, Digital Realty LON1' },
            { city: 'Marseille', facilities: 'Digital Realty MRS1' },
          ],
        },
      ],
      backhauls: [
        {
          items: [
            { route: 'London - Lisbon', capacity: '200 Gbps', pct: 100 },
            { route: 'London - Marseille', capacity: '100 Gbps', pct: 50 },
            { route: 'Lisbon - Marseille', capacity: '100 Gbps', pct: 50 },
          ],
        },
      ],
    },
    {
      id: 'africa',
      titleKey: 'AFRICA_TITLE',
      dataCenters: [
        {
          items: [
            { city: 'Luanda', facilities: 'Angonap I' },
            { city: 'Cape Town', facilities: 'Teraco CT1' },
            { city: 'Durban', facilities: 'Teraco DB1' },
            { city: 'Accra', facilities: 'PAIX DC' },
            { city: 'Johannesburg', facilities: 'Teraco JB1, Digital Park Africa, NTT Parklands' },
            { city: 'Lagos, Nigeria', facilities: 'RACKCENTER, 21ST CENTURY, MEDALLION, WACS CLS' },
          ],
        },
      ],
      backhauls: [
        {
          headingPrefix: 'Lagos — ',
          items: [
            { route: 'Rack Center - Medallion', capacity: '400 Gbps', pct: 100 },
            { route: 'Rack Center - 21st Century', capacity: '400 Gbps', pct: 100 },
            { route: '21st Century - Equinix LG2', capacity: '400 Gbps', pct: 100 },
            { route: 'Medallion - WACS CLS', capacity: '400 Gbps', pct: 100 },
          ],
        },
        {
          headingPrefix: 'South Africa — ',
          items: [
            { route: 'Cape Town - Johannesburg (NTT Parklands)', capacity: '100 Gbps', pct: 25 },
            { route: 'Cape Town - Johannesburg (Teraco JB1)', capacity: '100 Gbps', pct: 25 },
            { route: 'Johannesburg (Teraco JB1) - Durban', capacity: '100 Gbps', pct: 25 },
            { route: 'Johannesburg (NTT Parklands) - Digital Park Africa', capacity: '10 Gbps', pct: 12 },
            { route: 'Johannesburg (NTT Parklands) - Teraco JB1', capacity: '10 Gbps', pct: 12 },
            { route: 'Digital Park Africa - Teraco JB1', capacity: '10 Gbps', pct: 12 },
          ],
        },
      ],
    },
  ];

  readonly activeSlide = computed(() => this.slides[this.activeIndex()]);
  readonly isActiveSlideLoading = computed(() => !this.loadedSlides()[this.activeIndex()]);
  readonly activeModalSlide = computed(() => {
    const id = this.activeModalId();
    return id ? this.slides.find((s) => s.id === id) ?? null : null;
  });
  readonly activeRegionData = computed(
    () => this.regions.find((r) => r.id === this.activeRegion()) ?? this.regions[0],
  );

  ngAfterViewInit(): void {
    if (!this.isBrowser) {
      return;
    }

    const sectionEl = this.slideshowSection?.nativeElement;
    if (sectionEl && typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]) {
            this.inView.set(entries[0].isIntersecting);
          }
        },
        { rootMargin: '100px 0px' }
      );
      observer.observe(sectionEl);
      this.destroyRef.onDestroy(() => observer.disconnect());
    }

    this.preloadTimer = setTimeout(() => {
      this.preloadTimer = null;
      this.preloadRemainingMaps();
    }, 900);
  }

  isSlideWarmed(index: number): boolean {
    return this.warmedSlides().has(index);
  }

  markSlideLoaded(index: number): void {
    if (this.loadedSlides()[index]) return;
    this.loadedSlides.update((map) => ({ ...map, [index]: true }));
  }

  selectSlide(index: number): void {
    this.markSlideWarmed(index);
    this.activeIndex.set(index);
  }

  prevSlide(): void {
    const len = this.slides.length;
    const next = (this.activeIndex() - 1 + len) % len;
    this.markSlideWarmed(next);
    this.activeIndex.set(next);
  }

  nextSlide(): void {
    const len = this.slides.length;
    const next = (this.activeIndex() + 1) % len;
    this.markSlideWarmed(next);
    this.activeIndex.set(next);
  }

  private markSlideWarmed(index: number): void {
    if (this.warmedSlides().has(index)) return;
    this.warmedSlides.update((prev) => {
      const next = new Set(prev);
      next.add(index);
      return next;
    });
  }

  private preloadRemainingMaps(): void {
    if (!this.isBrowser || typeof Image === 'undefined') return;
    this.slides.forEach((slide, idx) => {
      if (idx === 0 || this.warmedSlides().has(idx)) return;
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        this.markSlideWarmed(idx);
        this.markSlideLoaded(idx);
      };
      img.src = slide.mapSrc;
    });
  }

  openCableModal(id: CableId): void {
    this.activeModalId.set(id);
    if (id === 'global') {
      this.activeRegion.set('america');
    }
    const dialog = this.cableDialog?.nativeElement;
    if (dialog && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    }
  }

  closeCableModal(): void {
    const dialog = this.cableDialog?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    } else {
      this.onDialogClosed();
    }
  }

  onDialogClosed(): void {
    this.activeModalId.set(null);
    document.body.style.overflow = '';
  }

  onBackdropClick(event: MouseEvent): void {
    const dialog = this.cableDialog?.nativeElement;
    if (dialog && event.target === dialog) {
      dialog.close();
    }
  }

  selectRegion(region: RegionId): void {
    this.activeRegion.set(region);
  }

  useLanguage(language: string): void {
    this.translate.use(language);
  }

  ngOnDestroy(): void {
    if (this.preloadTimer) {
      clearTimeout(this.preloadTimer);
      this.preloadTimer = null;
    }
    if (this.isBrowser) {
      document.body.style.overflow = '';
    }
  }
}
