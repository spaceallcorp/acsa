import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, PLATFORM_ID, ViewChild, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { MenuComponent } from '../../layout/menu/menu.component';
import { AngolacablesComponent } from '../../layout/angolacables/angolacables.component';
import { ServicosComponent } from '../../layout/servicos/servicos.component';
import { RodapeComponent } from '../../layout/rodape/rodape.component';
import { SliderComponent } from '../../layout/slider/slider.component';
import { ParceirosComponent } from '../../layout/parceiros/parceiros.component';
import { BlogComponent } from '../../layout/blog/blog.component';
import { NumerosComponent } from '../../layout/numeros/numeros.component';
import { EventosComponent } from '../../layout/eventos/eventos.component';
import { TelcablesComponent } from '../../layout/telcables/telcables.component';
import { AdComponent } from '../../layout/ad/ad.component';
import { Ad2Component } from '../../layout/ad2/ad2.component';
import { CertificacoesComponent } from '../../layout/certificacoes/certificacoes.component';
import {
  ThreatReportLang,
  ThreatReportPopupComponent,
} from '../../layout/threat-report-popup/threat-report-popup.component';

@Component({
  selector: 'app-inicio',
  imports: [
    RouterLink,
    TranslatePipe,
    MenuComponent,
    SliderComponent,
    ServicosComponent,
    AngolacablesComponent,
    NumerosComponent,
    CertificacoesComponent,
    TelcablesComponent,
    AdComponent,
    EventosComponent,
    ParceirosComponent,
    BlogComponent,
    Ad2Component,
    RodapeComponent,
    ThreatReportPopupComponent,
  ],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InicioComponent {
  @ViewChild(ThreatReportPopupComponent)
  private threatReportPopup?: ThreatReportPopupComponent;

  private readonly platformId = inject(PLATFORM_ID);

  readonly bannerStats = [
    { valueKey: 'homeBanner.chip1Value', labelKey: 'homeBanner.chip1Label' },
    { valueKey: 'homeBanner.chip2Value', labelKey: 'homeBanner.chip2Label' },
    { valueKey: 'homeBanner.chip3Value', labelKey: 'homeBanner.chip3Label' },
  ] as const;

  openThreatReportPopup(source = 'home_banner', lang?: ThreatReportLang): void {
    this.trackThreatReportCta(source, { report_lang: lang ?? 'auto' });
    this.threatReportPopup?.open(source, lang);
  }

  trackThreatReportHighlights(): void {
    this.trackThreatReportCta('home_banner', { action: 'highlights' });
  }

  private trackThreatReportCta(source: string, extra: Record<string, unknown> = {}): void {
    if (isPlatformBrowser(this.platformId) && typeof window.gtag === 'function') {
      window.gtag('event', 'threat_report_cta_click', {
        source,
        page: '/',
        ...extra,
      });
    }
  }
}
