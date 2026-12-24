import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import emailjs from '@emailjs/browser';
import { environment } from '../../../environments/environment';

export type ThreatReportLang = 'en' | 'pt';
export type ThreatReportModalStep = 'intro' | 'form' | 'success';

export const DEFAULT_THREAT_REPORT_URLS: Record<ThreatReportLang, string> = {
  pt: 'https://marketing.host2africa.com/drive/docs/Relatorio_CiberSeguranca_Africa_Ataques_DDoS_2026.pdf',
  en: 'https://marketing.host2africa.com/drive/docs/Cybersecurity_Report_Africa_DDoS_Attacks_2026.pdf',
};

@Component({
  selector: 'app-threat-report-popup',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, TranslatePipe],
  templateUrl: './threat-report-popup.component.html',
  styleUrl: './threat-report-popup.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:keydown.escape)': 'onEscapeKey()',
  },
})
export class ThreatReportPopupComponent implements OnInit, OnDestroy {
  /** Static in-memory session flag: resets on full browser reload (F5), persists across SPA route navigation */
  private static hasAutoTriggeredInAppSession = false;

  private readonly fb = inject(FormBuilder);
  private readonly translate = inject(TranslateService);
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);

  @Input() page = 'home';
  @Input() autoLaunch = true;
  @Input() countdownSeconds = 7;
  @Input() downloadUrls: Partial<Record<ThreatReportLang, string>> = DEFAULT_THREAT_REPORT_URLS;

  readonly showLauncher = signal(false);
  readonly isOpen = signal(false);
  readonly modalStep = signal<ThreatReportModalStep>('intro');
  readonly countdown = signal(7);
  readonly isSubmitting = signal(false);
  readonly submitSuccess = signal(false);
  readonly showValidationError = signal(false);
  readonly activeLang = signal<ThreatReportLang>('pt');
  readonly launchSource = signal<string>('auto_countdown');

  readonly narrativeChips = [
    { valueKey: 'homeBanner.chip1Value', labelKey: 'homeBanner.chip1Label' },
    { valueKey: 'homeBanner.chip2Value', labelKey: 'homeBanner.chip2Label' },
    { valueKey: 'homeBanner.chip3Value', labelKey: 'homeBanner.chip3Label' },
  ] as const;

  readonly highlightKeys = [
    'threatReport.highlight1',
    'threatReport.highlight2',
    'threatReport.highlight3',
  ] as const;

  readonly activeDownloadUrl = computed(() => {
    const lang = this.activeLang();
    return (
      this.downloadUrls[lang] ||
      DEFAULT_THREAT_REPORT_URLS[lang] ||
      this.downloadUrls['en'] ||
      DEFAULT_THREAT_REPORT_URLS.en
    );
  });
  readonly isExternalDownload = computed(
    () => /^https?:\/\//i.test(this.activeDownloadUrl()) || this.activeDownloadUrl().endsWith('.pdf'),
  );

  readonly reportLanguages: readonly { code: ThreatReportLang; label: string }[] = [
    { code: 'pt', label: 'PT' },
    { code: 'en', label: 'EN' },
  ];

  readonly form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/)]],
    company: [''],
    role: [''],
    country: ['', [Validators.required, Validators.minLength(2)]],
    phone: [''],
    consent: [false, [Validators.requiredTrue]],
  });

  private launchTimeoutId: ReturnType<typeof setTimeout> | null = null;
  private tickIntervalId: ReturnType<typeof setInterval> | null = null;
  private langSub?: Subscription;
  private hasExplicitLangOverride = false;
  private windowLoadHandler: (() => void) | null = null;

  ngOnInit(): void {
    this.syncLanguageFromTranslate();
    this.langSub = this.translate.onLangChange.subscribe(() => {
      if (!this.hasExplicitLangOverride) {
        this.syncLanguageFromTranslate();
      }
    });

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (this.autoLaunch && !ThreatReportPopupComponent.hasAutoTriggeredInAppSession) {
      if (this.document.readyState === 'complete') {
        this.startAutoCountdown();
      } else {
        this.windowLoadHandler = () => {
          this.removeWindowLoadListener();
          if (this.autoLaunch && !ThreatReportPopupComponent.hasAutoTriggeredInAppSession) {
            this.startAutoCountdown();
          }
        };
        window.addEventListener('load', this.windowLoadHandler, { once: true });
      }
    }
  }

  ngOnDestroy(): void {
    this.clearTimers();
    this.removeWindowLoadListener();
    this.langSub?.unsubscribe();
    if (this.isOpen()) {
      this.setBodyScrollLocked(false);
    }
  }

  /** Public API for manual triggers via @ViewChild */
  open(source = 'manual', lang?: ThreatReportLang): void {
    ThreatReportPopupComponent.hasAutoTriggeredInAppSession = true;
    this.clearTimers();
    this.removeWindowLoadListener();
    this.showLauncher.set(false);
    this.launchSource.set(source);

    if (lang) {
      this.hasExplicitLangOverride = true;
      this.activeLang.set(this.normalizeLang(lang));
    } else if (!this.hasExplicitLangOverride) {
      this.syncLanguageFromTranslate();
    }

    this.showValidationError.set(false);
    this.modalStep.set(this.submitSuccess() ? 'success' : 'intro');
    this.isOpen.set(true);
    this.setBodyScrollLocked(true);
    this.trackEvent('threat_report_popup_open', {
      page: this.page,
      source,
      report_lang: this.activeLang(),
    });
  }

  /** Reveal the registration form inside the modal when user clicks "Get the Report" */
  proceedToForm(): void {
    this.showValidationError.set(false);
    this.modalStep.set('form');
    this.trackEvent('threat_report_form_reveal', {
      page: this.page,
      source: this.launchSource(),
      report_lang: this.activeLang(),
    });
  }

  backToIntro(): void {
    this.showValidationError.set(false);
    this.modalStep.set('intro');
  }

  /** Public API to close the modal */
  close(): void {
    if (!this.isOpen()) {
      return;
    }
    this.isOpen.set(false);
    this.setBodyScrollLocked(false);
    this.trackEvent('threat_report_popup_close', {
      page: this.page,
      source: this.launchSource(),
      submitted: this.submitSuccess(),
    });
  }

  onLauncherClick(): void {
    this.open('launcher_card');
  }

  dismissLauncher(event: Event): void {
    event.stopPropagation();
    ThreatReportPopupComponent.hasAutoTriggeredInAppSession = true;
    this.clearTimers();
    this.removeWindowLoadListener();
    this.showLauncher.set(false);
    this.trackEvent('threat_report_launcher_dismiss', {
      page: this.page,
      remaining_seconds: this.countdown(),
    });
  }

  selectReportLang(lang: ThreatReportLang): void {
    this.hasExplicitLangOverride = true;
    this.activeLang.set(lang);
  }

  hasFieldError(controlName: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }

  onSubmit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.showValidationError.set(true);
      return;
    }

    this.showValidationError.set(false);
    this.isSubmitting.set(true);

    const raw = this.form.getRawValue();
    const nameParts = raw.fullName.trim().split(/\s+/);
    const firstName = nameParts[0] || raw.fullName.trim();
    const lastName = nameParts.slice(1).join(' ');
    const reportLangUpper = this.activeLang().toUpperCase();

    const payload = {
      ...raw,
      firstName,
      lastName,
      companyName: raw.company || '',
      companyPosition: raw.role || '',
      region: raw.country,
      department: 'Threat Report 2026',
      message: `Lead requested report download (Africa Cybersecurity Report — DDoS Attacks 2026 · ${reportLangUpper} · page: ${this.page} · source: ${this.launchSource()}).`,
      page: this.page,
      source: this.launchSource(),
      report_lang: this.activeLang(),
      subject: 'Threat Report 2026 Download Lead',
    };

    const emailConfig = environment.emailjs?.contacto;
    const hasEmailJsConfig =
      !!emailConfig?.serviceId &&
      !!emailConfig?.templateId &&
      !!emailConfig?.publicKey &&
      !emailConfig.serviceId.startsWith('YOUR_');

    const finalizeSuccess = () => {
      this.isSubmitting.set(false);
      this.submitSuccess.set(true);
      this.modalStep.set('success');
      this.trackEvent('threat_report_download_submit', {
        page: this.page,
        source: this.launchSource(),
        report_lang: this.activeLang(),
      });
    };

    if (hasEmailJsConfig) {
      emailjs
        .send(emailConfig.serviceId, emailConfig.templateId, payload, {
          publicKey: emailConfig.publicKey,
        })
        .then(finalizeSuccess)
        .catch(() => finalizeSuccess());
    } else {
      finalizeSuccess();
    }
  }

  onDownloadClick(): void {
    this.trackEvent('threat_report_pdf_download', {
      page: this.page,
      source: this.launchSource(),
      report_lang: this.activeLang(),
    });
  }

  onEscapeKey(): void {
    if (this.isOpen()) {
      this.close();
    }
  }

  private startAutoCountdown(): void {
    ThreatReportPopupComponent.hasAutoTriggeredInAppSession = true;
    const totalSeconds = Math.max(1, Math.round(this.countdownSeconds));
    this.countdown.set(totalSeconds);
    this.showLauncher.set(true);

    this.trackEvent('threat_report_launcher_shown', {
      page: this.page,
      duration_seconds: totalSeconds,
    });

    this.tickIntervalId = setInterval(() => {
      const next = this.countdown() - 1;
      if (next >= 1) {
        this.countdown.set(next);
      }
    }, 1000);

    this.launchTimeoutId = setTimeout(() => {
      this.clearTimers();
      this.showLauncher.set(false);
      this.open('auto_countdown');
    }, totalSeconds * 1000);
  }

  private clearTimers(): void {
    if (this.launchTimeoutId !== null) {
      clearTimeout(this.launchTimeoutId);
      this.launchTimeoutId = null;
    }
    if (this.tickIntervalId !== null) {
      clearInterval(this.tickIntervalId);
      this.tickIntervalId = null;
    }
  }

  private removeWindowLoadListener(): void {
    if (this.windowLoadHandler && isPlatformBrowser(this.platformId)) {
      window.removeEventListener('load', this.windowLoadHandler);
      this.windowLoadHandler = null;
    }
  }

  private syncLanguageFromTranslate(): void {
    const raw = this.translate.currentLang || this.translate.defaultLang || 'pt';
    this.activeLang.set(this.normalizeLang(raw));
  }

  private normalizeLang(lang: string): ThreatReportLang {
    const lower = (lang || '').toLowerCase();
    if (lower.startsWith('pt')) return 'pt';
    return 'en';
  }

  private setBodyScrollLocked(locked: boolean): void {
    if (isPlatformBrowser(this.platformId)) {
      this.document.body.style.overflow = locked ? 'hidden' : '';
    }
  }

  private trackEvent(eventName: string, params: Record<string, unknown>): void {
    if (isPlatformBrowser(this.platformId) && typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  }
}
