import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

export interface PartnerItem {
  readonly id: string;
  readonly name: string;
  readonly src: string;
  readonly url: string;
}

@Component({
  selector: 'app-parceiros',
  imports: [TranslatePipe],
  templateUrl: './parceiros.component.html',
  styleUrl: './parceiros.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ParceirosComponent implements AfterViewInit {
  private readonly translate = inject(TranslateService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  @ViewChild('partnersSection') private partnersSection?: ElementRef<HTMLElement>;

  readonly inView = signal(false);

  readonly partners: readonly PartnerItem[] = [
    { id: 'akamai', name: 'Akamai', src: '/img/parceiros/akamai.png', url: 'https://www.akamai.com/' },
    { id: 'gcorelabs', name: 'Gcore', src: '/img/parceiros/gcorelabs.png', url: 'https://gcore.com/' },
    { id: 'interxion', name: 'Interxion (Digital Realty)', src: '/img/parceiros/interxion.png', url: 'https://www.digitalrealty.com/' },
    { id: 'kentik', name: 'Kentik', src: '/img/parceiros/kentik.png', url: 'https://www.kentik.com/' },
    { id: 'microsoft', name: 'Microsoft', src: '/img/parceiros/microsoft.png', url: 'https://www.microsoft.com/' },
    { id: 'megaport', name: 'Megaport', src: '/img/parceiros/megaport.png', url: 'https://www.megaport.com/' },
    { id: 'ciena', name: 'Ciena', src: '/img/parceiros/ciena.png', url: 'https://www.ciena.com/' },
    { id: 'ascenty', name: 'Ascenty', src: '/img/parceiros/ascenty.png', url: 'https://ascenty.com/' },
    { id: 'juniper', name: 'Juniper Networks', src: '/img/parceiros/juniper.png', url: 'https://www.juniper.net/' },
    { id: 'cloudflare', name: 'Cloudflare', src: '/img/parceiros/cloudflare.png', url: 'https://www.cloudflare.com/' },
    { id: 'decix', name: 'DE-CIX', src: '/img/parceiros/decix.png', url: 'https://www.de-cix.net/' },
    { id: 'nexus', name: 'Nexusguard', src: '/img/parceiros/nexus.png', url: 'https://www.nexusguard.com/' },
  ];

  ngAfterViewInit(): void {
    if (!this.isBrowser) {
      return;
    }

    const sectionEl = this.partnersSection?.nativeElement;
    if (sectionEl && typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]) {
            this.inView.set(entries[0].isIntersecting);
          }
        },
        { rootMargin: '150px 0px' }
      );
      observer.observe(sectionEl);
      this.destroyRef.onDestroy(() => observer.disconnect());
    } else {
      this.inView.set(true);
    }
  }

  useLanguage(language: string): void {
    this.translate.use(language);
  }
}
