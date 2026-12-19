import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { MenuComponent } from '../../layout/menu/menu.component';
import { RodapeComponent } from '../../layout/rodape/rodape.component';
import { VagasListarComponent } from '../../layout/vagas-listar/vagas-listar.component';

@Component({
  selector: 'app-recrutamento',
  imports: [RouterLink, MenuComponent, RodapeComponent, VagasListarComponent, TranslatePipe],
  templateUrl: './recrutamento.component.html',
  styleUrl: './recrutamento.component.css',
})
export class RecrutamentoComponent {
  private readonly translate = inject(TranslateService);

  constructor() {
    this.translate.setDefaultLang('pt');
    this.translate.use(this.translate.currentLang || 'pt');
  }

  scrollToJobs(): void {
    document.getElementById('vagas-abertas')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  useLanguage(language: string): void {
    this.translate.use(language);
  }
}
