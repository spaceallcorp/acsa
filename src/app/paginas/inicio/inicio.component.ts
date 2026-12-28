import { ChangeDetectionStrategy, Component, ViewChild } from '@angular/core';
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
  @ViewChild('threatReportPopup') threatReportPopup?: ThreatReportPopupComponent;

  openThreatReport(source = 'home_cta', lang?: ThreatReportLang): void {
    this.threatReportPopup?.open(source, lang);
  }
}
