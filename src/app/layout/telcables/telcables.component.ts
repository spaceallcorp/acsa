import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

export interface OperationUnit {
  readonly id: string;
  readonly domain: string;
  readonly href: string;
  readonly logo: string;
  readonly alt: string;
  readonly external: boolean;
}

@Component({
  selector: 'app-telcables',
  imports: [TranslatePipe],
  templateUrl: './telcables.component.html',
  styleUrl: './telcables.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TelcablesComponent {
  readonly operations: readonly OperationUnit[] = [
    {
      id: 'angola',
      domain: 'angolacables.com',
      href: 'https://angolacables.com/',
      logo: 'img/telcables/svg/ac-teste-2.svg',
      alt: 'Angola Cables',
      external: false,
    },
    {
      id: 'south-africa',
      domain: 'telcables.co.za',
      href: 'https://telcables.co.za/',
      logo: 'img/telcables/svg/v2/telcables-africasul.svg',
      alt: 'TelCables South Africa',
      external: true,
    },
    {
      id: 'nigeria',
      domain: 'telcables.ng',
      href: 'https://telcables.ng/',
      logo: 'img/telcables/svg/v2/telcables-nigeria.svg',
      alt: 'TelCables Nigeria',
      external: true,
    },
    {
      id: 'brazil',
      domain: 'telcables.com.br',
      href: 'https://telcables.com.br/',
      logo: 'img/telcables/svg/v2/telcables-brasil.svg',
      alt: 'TelCables Brazil',
      external: true,
    },
    {
      id: 'usa',
      domain: 'telcables.net',
      href: 'https://telcables.net/',
      logo: 'img/telcables/svg/v2/telcables-usa.svg',
      alt: 'TelCables USA',
      external: true,
    },
    {
      id: 'europe',
      domain: 'telcables.pt',
      href: 'https://telcables.pt/',
      logo: 'img/telcables/svg/v2/telcables-europa.svg',
      alt: 'TelCables Europe',
      external: true,
    },
  ];

  constructor(private translate: TranslateService) {}

  useLanguage(language: string): void {
    this.translate.use(language);
  }
}
