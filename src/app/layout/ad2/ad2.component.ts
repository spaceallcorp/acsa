import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-ad2',
  imports: [TranslatePipe, RouterLink],
  templateUrl: './ad2.component.html',
  styleUrl: './ad2.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Ad2Component {
  constructor(private translate: TranslateService) {}

  useLanguage(language: string): void {
    this.translate.use(language);
  }
}
