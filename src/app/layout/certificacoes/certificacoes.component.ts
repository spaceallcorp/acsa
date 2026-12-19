import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

export interface RankingAward {
  readonly id: string;
  readonly image: string;
  readonly labelKey: string;
  readonly href: string;
}

export interface IsoCertification {
  readonly code: string;
  readonly image: string;
  readonly alt: string;
}

@Component({
  selector: 'app-certificacoes',
  imports: [TranslatePipe, RouterLink],
  templateUrl: './certificacoes.component.html',
  styleUrl: './certificacoes.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CertificacoesComponent {
  private readonly caidaUrl = 'https://asrank.caida.org/orgs/70bfa7d681';

  readonly rankings: readonly RankingAward[] = [
    {
      id: 'world',
      image: 'img/conectada-mundo.png',
      labelKey: 'conectada.mundo',
      href: this.caidaUrl,
    },
    {
      id: 'africa',
      image: 'img/first-interconected-angola-cables.png',
      labelKey: 'conectada.africa',
      href: this.caidaUrl,
    },
    {
      id: 'cplp',
      image: 'img/selocplp-pt-2024.png',
      labelKey: 'conectada.cplp',
      href: this.caidaUrl,
    },
  ];

  readonly certifications: readonly IsoCertification[] = [
    { code: 'ISO/IEC 20000', image: 'img/iso/iso20000.png', alt: 'ISO/IEC 20000 Certification' },
    { code: 'ISO/IEC 27701', image: 'img/iso/iso27701.png', alt: 'ISO/IEC 27701 Certification' },
    { code: 'ISO/IEC 27018', image: 'img/iso/iso27018.png', alt: 'ISO/IEC 27018 Certification' },
    { code: 'ISO/IEC 27001', image: 'img/iso/iso27001.png', alt: 'ISO/IEC 27001 Certification' },
    { code: 'ISO 37001', image: 'img/iso/iso37001.png', alt: 'ISO 37001 Certification' },
    { code: 'ISO 9001', image: 'img/iso/iso9001.png', alt: 'ISO 9001 Certification' },
  ];

  constructor(private translate: TranslateService) {}

  useLanguage(language: string): void {
    this.translate.use(language);
  }
}
