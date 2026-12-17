import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CookiesComponent } from './layout/cookies/cookies.component';
import { SeoService } from './services/seo.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TranslateModule, CookiesComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  standalone: true,
})
export class AppComponent {
  title = 'Angola Cables';

  private readonly translate = inject(TranslateService);
  private readonly seo = inject(SeoService);

  constructor() {
    this.translate.addLangs(['pt', 'en', 'fr']);
    this.translate.setDefaultLang('pt');
    this.translate.use('pt');

    this.seo.init();
    this.seo.setLanguage(this.translate.currentLang || 'pt');

    this.translate.onLangChange.subscribe((event) => {
      this.seo.setLanguage(event.lang);
    });
  }
}
