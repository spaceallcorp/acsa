import { ChangeDetectionStrategy, Component, ElementRef, OnDestroy, ViewChild, computed, inject, signal } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

export type CableId = 'global' | 'monet' | 'sacs' | 'wacs';
export type RegionId = 'america' | 'europe' | 'africa';

export interface CableSlide {
  readonly id: CableId;
  readonly mapSrc: string;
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
export class SliderComponent implements OnDestroy {
  private readonly translate = inject(TranslateService);

  @ViewChild('cableDialog') private cableDialog?: ElementRef<HTMLDialogElement>;

  readonly activeIndex = signal(0);
  readonly activeModalId = signal<CableId | null>(null);
  readonly activeRegion = signal<RegionId>('america');
  readonly loadedSlides = signal<Record<number, boolean>>({});

  readonly slides: readonly CableSlide[] = [
    {
      id: 'global',
      mapSrc: '/img/mapas/angolacablesmapa-geral-032026.webp',
      thumbSrc: '/img/buttons/global.png',
      titleKey: 'GLOBAL_NETWORK_TITLE',
    },
    {
      id: 'monet',
      mapSrc: '/img/mapas/angolacablesmapa-MONET-032026.webp',
      thumbSrc: '/img/buttons/monet.png',
      titleKey: 'MONET',
      fiberKey: 'MONET_FIBER',
    },
    {
      id: 'sacs',
      mapSrc: '/img/mapas/angolacablesmapa-SACS-032026.webp',
      thumbSrc: '/img/buttons/sacs.png',
      titleKey: 'SACS',
      fiberKey: 'SACS_FIBER',
    },
    {
      id: 'wacs',
      mapSrc: '/img/mapas/angolacablesmapa-WACS-032026.webp',
      thumbSrc: '/img/buttons/wacs.png',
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

  markSlideLoaded(index: number): void {
    if (this.loadedSlides()[index]) return;
    this.loadedSlides.update((map) => ({ ...map, [index]: true }));
  }

  selectSlide(index: number): void {
    this.activeIndex.set(index);
  }

  prevSlide(): void {
    const len = this.slides.length;
    this.activeIndex.set((this.activeIndex() - 1 + len) % len);
  }

  nextSlide(): void {
    const len = this.slides.length;
    this.activeIndex.set((this.activeIndex() + 1) % len);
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
    document.body.style.overflow = '';
  }
}
