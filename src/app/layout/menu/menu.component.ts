import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-menu',
  imports: [RouterLink, CommonModule, TranslateModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuComponent implements OnInit {
  private readonly translate = inject(TranslateService);
  private readonly cdr = inject(ChangeDetectorRef);

  selectedFlag = 'img/bandeiras/ao.png';
  selectedLanguage = 'PT';

  ngOnInit(): void {
    this.updateLanguageDisplay(this.translate.currentLang || 'pt');
  }

  useLanguage(language: string): void {
    this.translate.use(language);
    this.updateLanguageDisplay(language);
  }

  onLanguageChange(event: Event): void {
    const selectedValue = (event.target as HTMLSelectElement).value;
    this.useLanguage(selectedValue);
  }

  private updateLanguageDisplay(language: string): void {
    if (language === 'en') {
      this.selectedFlag = 'img/bandeiras/usa.png';
      this.selectedLanguage = 'EN';
    } else if (language === 'fr') {
      this.selectedFlag = 'img/bandeiras/fr.png';
      this.selectedLanguage = 'FR';
    } else {
      this.selectedFlag = 'img/bandeiras/ao.png';
      this.selectedLanguage = 'PT';
    }
    this.cdr.markForCheck();
  }
}
