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
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import emailjs from '@emailjs/browser';
import { environment } from '../../../environments/environment';

export type ThreatReportLang = 'en' | 'pt';

export const DEFAULT_THREAT_REPORT_URLS: Record<ThreatReportLang, string> = {
  pt: 'https://marketing.host2africa.com/drive/docs/Relatorio_CiberSeguranca_Africa_Ataques_DDoS_2026.pdf',
  en: 'https://marketing.host2africa.com/drive/docs/Cybersecurity_Report_Africa_DDoS_Attacks_2026.pdf',
};

interface ReportCopy {
  readonly badge: string;
  readonly launcherTitle: string;
  readonly launcherSubtitle: (seconds: number) => string;
  readonly launcherAria: string;
  readonly dismissAria: string;
  readonly modalTitle: string;
  readonly modalDesc: string;
  readonly highlights: readonly string[];
  readonly langLabel: string;
  readonly fullName: string;
  readonly fullNamePlaceholder: string;
  readonly email: string;
  readonly emailPlaceholder: string;
  readonly company: string;
  readonly companyPlaceholder: string;
  readonly role: string;
  readonly rolePlaceholder: string;
  readonly country: string;
  readonly countryPlaceholder: string;
  readonly phone: string;
  readonly phonePlaceholder: string;
  readonly consentPrefix: string;
  readonly consentLink: string;
  readonly submitLabel: string;
  readonly submittingLabel: string;
  readonly validationError: string;
  readonly successTitle: string;
  readonly successDesc: string;
  readonly downloadCta: string;
  readonly closeLabel: string;
  readonly closeAria: string;
}

const REPORT_COPY: Record<ThreatReportLang, ReportCopy> = {
  en: {
    badge: 'Threat Intelligence · 2026 Edition',
    launcherTitle: 'Threat Report 2026 Is Here!',
    launcherSubtitle: (s: number) => `Get the Report in ${s}s...`,
    launcherAria: 'Open Threat Report 2026 download popup',
    dismissAria: 'Dismiss Threat Report countdown',
    modalTitle: 'Angola Cables Threat Report 2026',
    modalDesc:
      'Access exclusive backbone telemetry, DDoS mitigation trends across Africa and the Atlantic, and practical defense insights for critical digital infrastructure.',
    highlights: [
      'Real-time DDoS attack vectors & volumetric trends',
      'Regional threat landscape across Africa, LatAm & Europe',
      'Actionable resilience blueprint for ISPs and enterprises',
    ],
    langLabel: 'Report language',
    fullName: 'Full name',
    fullNamePlaceholder: 'Your full name',
    email: 'Work email',
    emailPlaceholder: 'name@company.com',
    company: 'Company / Organization',
    companyPlaceholder: 'Company name',
    role: 'Job title',
    rolePlaceholder: 'e.g. CTO, CISO, Network Engineer',
    country: 'Country / Region',
    countryPlaceholder: 'e.g. Angola, South Africa, Brazil',
    phone: 'Phone (optional)',
    phonePlaceholder: '+244 900 000 000',
    consentPrefix: 'I agree to the processing of my details according to the',
    consentLink: 'Privacy Policy',
    submitLabel: 'Download Threat Report 2026',
    submittingLabel: 'Preparing your report...',
    validationError: 'Please complete all required fields and accept the Privacy Policy.',
    successTitle: 'Your Threat Report 2026 is ready!',
    successDesc:
      'Thank you for registering. Click below to download your copy or explore our Anti-DDoS and cybersecurity solutions.',
    downloadCta: 'Download PDF Report',
    closeLabel: 'Close',
    closeAria: 'Close Threat Report popup',
  },
  pt: {
    badge: 'Inteligência de Ameaças · Edição 2026',
    launcherTitle: 'Threat Report 2026 Já Chegou!',
    launcherSubtitle: (s: number) => `Obter o Relatório em ${s}s...`,
    launcherAria: 'Abrir janela para descarregar o Threat Report 2026',
    dismissAria: 'Fechar contador do Threat Report',
    modalTitle: 'Relatório de Ameaças Angola Cables 2026',
    modalDesc:
      'Aceda a telemetria exclusiva do backbone, tendências de mitigação DDoS em África e no Atlântico e recomendações práticas de protecção para infra-estruturas críticas.',
    highlights: [
      'Vectores de ataques DDoS e tendências volumétricas reais',
      'Panorama regional de ameaças em África, América Latina e Europa',
      'Guia prático de resiliência para ISPs e empresas',
    ],
    langLabel: 'Idioma do relatório',
    fullName: 'Nome completo',
    fullNamePlaceholder: 'O seu nome completo',
    email: 'E-mail profissional',
    emailPlaceholder: 'nome@empresa.com',
    company: 'Empresa / Organização',
    companyPlaceholder: 'Nome da empresa',
    role: 'Cargo / Função',
    rolePlaceholder: 'Ex.: CTO, CISO, Engenheiro de Redes',
    country: 'País / Região',
    countryPlaceholder: 'Ex.: Angola, Brasil, Portugal',
    phone: 'Telefone (opcional)',
    phonePlaceholder: '+244 900 000 000',
    consentPrefix: 'Concordo com o tratamento dos meus dados de acordo com a',
    consentLink: 'Política de Privacidade',
    submitLabel: 'Descarregar Threat Report 2026',
    submittingLabel: 'A preparar o relatório...',
    validationError: 'Por favor, preencha todos os campos obrigatórios e aceite a Política de Privacidade.',
    successTitle: 'O seu Threat Report 2026 está pronto!',
    successDesc:
      'Obrigado pelo registo. Clique abaixo para descarregar o documento ou explorar as nossas soluções de protecção Anti-DDoS.',
    downloadCta: 'Descarregar Relatório PDF',
    closeLabel: 'Fechar',
    closeAria: 'Fechar janela do Threat Report',
  },
};

@Component({
  selector: 'app-threat-report-popup',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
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
  readonly countdown = signal(7);
  readonly isSubmitting = signal(false);
  readonly submitSuccess = signal(false);
  readonly showValidationError = signal(false);
  readonly activeLang = signal<ThreatReportLang>('en');
  readonly launchSource = signal<string>('auto_countdown');

  readonly copy = computed(() => REPORT_COPY[this.activeLang()]);
  readonly launcherSubtitle = computed(() => this.copy().launcherSubtitle(this.countdown()));
  readonly activeDownloadUrl = computed(() => {
    const lang = this.activeLang();
    return (
      this.downloadUrls[lang] ||
      DEFAULT_THREAT_REPORT_URLS[lang] ||
      this.downloadUrls['en'] ||
      DEFAULT_THREAT_REPORT_URLS.en
    );
  });
  readonly isExternalDownload = computed(() => /^https?:\/\//i.test(this.activeDownloadUrl()) || this.activeDownloadUrl().endsWith('.pdf'));

  readonly reportLanguages: readonly { code: ThreatReportLang; label: string }[] = [
    { code: 'pt', label: 'PT' },
    { code: 'en', label: 'EN' },
  ];

  readonly form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/)]],
    company: ['', [Validators.required, Validators.minLength(2)]],
    role: ['', [Validators.required, Validators.minLength(2)]],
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
    this.isOpen.set(true);
    this.setBodyScrollLocked(true);
    this.trackEvent('threat_report_popup_open', {
      page: this.page,
      source,
      report_lang: this.activeLang(),
    });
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

    const payload = {
      ...this.form.getRawValue(),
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
