import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { PolicyLayoutComponent, PolicyTocItem } from '../../layout/policy-layout/policy-layout.component';
import { CookieConsentService } from '../../services/cookie-consent.service';

@Component({
  selector: 'app-politicas-cookies',
  standalone: true,
  imports: [PolicyLayoutComponent, TranslatePipe],
  templateUrl: './politicas-cookies.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PoliticasCookiesComponent {
  private readonly cookieConsent = inject(CookieConsentService);
  readonly cookiesUpdatedDate = '2025-01-15';

  readonly toc: readonly PolicyTocItem[] = [
    { id: 'sec-1', number: '01', labelKey: 'policies.cookies.intro.title' },
    { id: 'sec-2', number: '02', labelKey: 'policies.cookies.definitions.title' },
    { id: 'sec-3', number: '03', labelKey: 'policies.cookies.purpose.title' },
    { id: 'sec-4', number: '04', labelKey: 'policies.cookies.whatAre.title' },
    { id: 'sec-5', number: '05', labelKey: 'policies.cookies.types.title' },
    { id: 'sec-6', number: '06', labelKey: 'policies.cookies.management.title' },
    { id: 'sec-7', number: '07', labelKey: 'policies.cookies.updates.title' },
  ];

  openCookieSettings(): void {
    this.cookieConsent.openPreferences();
  }
}
