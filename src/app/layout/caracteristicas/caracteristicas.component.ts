import { Component } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

export interface RankingAward {
  readonly id: string;
  readonly image: string;
  readonly labelKey: string;
  readonly href: string;
}

@Component({
  selector: 'app-caracteristicas',
  imports: [TranslatePipe],
  templateUrl: './caracteristicas.component.html',
  styleUrl: './caracteristicas.component.css',
})
export class CaracteristicasComponent {
  private readonly caidaUrl = 'https://asrank.caida.org/orgs/70bfa7d681';

  readonly rankings: readonly RankingAward[] = [
    { id: 'world', image: 'img/conectada-mundo.png', labelKey: 'conectada.mundo', href: this.caidaUrl },
    { id: 'africa', image: 'img/first-interconected-angola-cables.png', labelKey: 'conectada.africa', href: this.caidaUrl },
    { id: 'cplp', image: 'img/selocplp-pt-2024.png', labelKey: 'conectada.cplp', href: this.caidaUrl },
  ];

  constructor(private translate: TranslateService) {}

  useLanguage(language: string): void {
    this.translate.use(language);
  }
}
