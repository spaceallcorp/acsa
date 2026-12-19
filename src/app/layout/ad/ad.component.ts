import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

export interface AdSlide {
  readonly id: string;
  readonly bgClass: string;
  readonly headlineKey?: string;
  readonly headlineLiteral?: string;
  readonly titleKey: string;
  readonly descKey: string;
  readonly ctaKey: string;
  readonly href: string;
  readonly logo?: string;
  readonly logoAlt?: string;
}

@Component({
  selector: 'app-ad',
  imports: [TranslatePipe],
  templateUrl: './ad.component.html',
  styleUrl: './ad.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdComponent {
  readonly slides: readonly AdSlide[] = [
    {
      id: 'clouds',
      bgClass: 'gradient-clouds',
      headlineKey: 'ad.clouds-headline',
      titleKey: 'ad.clouds-title',
      descKey: 'ad.clouds-desc',
      ctaKey: 'comecar',
      href: 'https://www.clouds2africa.com/',
      logo: '/img/clouds-banner.png',
      logoAlt: 'Clouds2Africa',
    },
    {
      id: 'host2',
      bgClass: 'gradient-host2',
      headlineKey: 'ad.host2-headline',
      titleKey: 'ad.host2-title',
      descKey: 'ad.host2-desc',
      ctaKey: 'comecar',
      href: 'https://ai.host2africa.com/',
      logo: '/img/host2africa.png',
      logoAlt: 'Host2Africa',
    },
    {
      id: 'partners',
      bgClass: 'gradient-partners',
      headlineKey: 'ad.partner.program.headline',
      titleKey: 'ad.partner.program.titulo',
      descKey: 'ad.partner.program.desc',
      ctaKey: 'parceiro.tornar.se',
      href: 'https://partners.angolacables.co.ao/',
    },
    {
      id: 'acelera',
      bgClass: 'gradient-acelera',
      headlineKey: 'ad.acelera-headline',
      titleKey: 'ad.es.isp.titulo',
      descKey: 'ad.acelera-desc',
      ctaKey: 'comecar',
      href: 'https://aceleranet.ao/',
    },
    {
      id: 'ecobizz',
      bgClass: 'gradient-ecobizz',
      headlineLiteral: 'Ecobizz',
      titleKey: 'ad.ecobizz.titulo',
      descKey: 'ad.ecobizz.desc',
      ctaKey: 'comecar',
      href: 'https://ecobizz.ao/',
      logo: '/img/ecobizz.webp',
      logoAlt: 'Ecobizz',
    },
  ];

  constructor(private translate: TranslateService) {}

  useLanguage(language: string): void {
    this.translate.use(language);
  }
}
