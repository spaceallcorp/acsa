import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, OnDestroy, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

export interface MetricStat {
  readonly id: string;
  readonly target: number;
  readonly prefix?: string;
  readonly labelKey: string;
}

@Component({
  selector: 'app-numeros',
  imports: [TranslatePipe],
  templateUrl: './numeros.component.html',
  styleUrl: './numeros.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NumerosComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly translate = inject(TranslateService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly stats: readonly MetricStat[] = [
    { id: 'cabos', target: 3, labelKey: 'num.cabos' },
    { id: 'ixp', target: 27, prefix: '+', labelKey: 'num.ixp' },
    { id: 'dc', target: 1000, prefix: '+', labelKey: 'num.datacenters' },
    { id: 'pops', target: 30, prefix: '+', labelKey: 'num.pops' },
    { id: 'peering', target: 6000, prefix: '+', labelKey: 'num.peering' },
    { id: 'continentes', target: 4, prefix: '+', labelKey: 'num.continentes' },
  ];

  readonly displayValues = signal<number[]>(this.stats.map(() => 0));

  private observer: IntersectionObserver | null = null;
  private rafId: number | null = null;
  private hasAnimated = false;

  ngAfterViewInit(): void {
    if (!this.isBrowser) {
      this.displayValues.set(this.stats.map((s) => s.target));
      this.hasAnimated = true;
      return;
    }

    const reduceMotion = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      this.displayValues.set(this.stats.map((s) => s.target));
      this.hasAnimated = true;
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !this.hasAnimated) {
          this.hasAnimated = true;
          this.animateCounts();
          this.observer?.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    this.observer.observe(this.host.nativeElement);
  }

  useLanguage(language: string): void {
    this.translate.use(language);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
  }

  private animateCounts(): void {
    const duration = 1200;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      this.displayValues.set(
        this.stats.map((s) => (progress >= 1 ? s.target : Math.round(s.target * eased)))
      );

      if (progress < 1) {
        this.rafId = requestAnimationFrame(step);
      } else {
        this.rafId = null;
      }
    };

    this.rafId = requestAnimationFrame(step);
  }
}
