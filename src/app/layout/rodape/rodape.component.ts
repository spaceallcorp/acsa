import { ChangeDetectionStrategy, Component, ElementRef, OnDestroy, ViewChild, inject, signal } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
import { CookieConsentService } from '../../services/cookie-consent.service';

@Component({
  selector: 'app-rodape',
  imports: [TranslatePipe, RouterLink],
  templateUrl: './rodape.component.html',
  styleUrl: './rodape.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RodapeComponent implements OnDestroy {
  private readonly cookieConsent = inject(CookieConsentService);

  @ViewChild('policiesDialog')
  private policiesDialog?: ElementRef<HTMLDialogElement>;

  readonly currentYear = new Date().getFullYear();
  readonly policiesModalOpen = signal(false);

  constructor(private readonly translate: TranslateService) {}

  useLanguage(language: string): void {
    this.translate.use(language);
  }

  openPoliciesModal(): void {
    const dialog = this.policiesDialog?.nativeElement;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    this.policiesModalOpen.set(true);
    this.setBodyScrollLock(true);
  }

  closePoliciesModal(): void {
    const dialog = this.policiesDialog?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    }
    this.policiesModalOpen.set(false);
    this.setBodyScrollLock(false);
  }

  onDialogClosed(): void {
    this.policiesModalOpen.set(false);
    this.setBodyScrollLock(false);
  }

  onPoliciesBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closePoliciesModal();
    }
  }

  openCookieSettings(): void {
    this.closePoliciesModal();
    this.cookieConsent.openPreferences();
  }

  ngOnDestroy(): void {
    const dialog = this.policiesDialog?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    }
    this.setBodyScrollLock(false);
  }

  private setBodyScrollLock(locked: boolean): void {
    if (typeof document !== 'undefined' && document.body) {
      document.body.style.overflow = locked ? 'hidden' : '';
    }
  }
}
