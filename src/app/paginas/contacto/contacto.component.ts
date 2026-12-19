import { Component, ElementRef, OnDestroy, ViewChild, computed, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import emailjs, { type EmailJSResponseStatus } from '@emailjs/browser';
import { MenuComponent } from '../../layout/menu/menu.component';
import { RodapeComponent } from '../../layout/rodape/rodape.component';
import { environment } from '../../../environments/environment';

export interface OfficeAddress {
  readonly title: string;
  readonly lines: readonly string[];
  readonly phone?: string;
}

export type ContactFeedbackState = 'success' | 'error' | 'validation' | null;

@Component({
  selector: 'app-contacto',
  imports: [TranslatePipe, ReactiveFormsModule, MenuComponent, RodapeComponent],
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.css',
})
export class ContactoComponent implements OnDestroy {
  private readonly translate = inject(TranslateService);
  private readonly fb = inject(FormBuilder);

  @ViewChild('feedbackDialog') private feedbackDialog?: ElementRef<HTMLDialogElement>;

  readonly isSubmitting = signal(false);
  readonly feedbackState = signal<ContactFeedbackState>(null);
  readonly selectedCountry = signal<string>('Angola');

  readonly countries: readonly string[] = [
    'Angola',
    'África do Sul',
    'Nigéria',
    'Portugal',
    'Brasil',
  ];

  readonly addresses: Record<string, readonly OfficeAddress[]> = {
    Angola: [
      {
        title: 'Sede',
        lines: ['Condomínio Rosalinda, Edifício 11-A', 'Estr. da Samba, Luanda, Angola'],
        phone: '+244 227 360 006',
      },
      {
        title: 'Data Center — AngoNAP Luanda',
        lines: ['Avenida Pedro Castro Van Dúnem Loy', 'Talatona, Luanda Sul, Angola'],
      },
      {
        title: 'Estação Sangano',
        lines: ['Praia de Sangano, Município da Kissama', 'Bengo, Angola'],
      },
    ],
    'África do Sul': [
      {
        title: 'Johannesburg',
        lines: [
          'Suite 1, The Pivot, Block E',
          '1 Montecasino Boulevard, Fourways',
          '2191 - Gauteng, South Africa',
        ],
        phone: '+27 (0) 10 005 5865',
      },
    ],
    Nigéria: [
      {
        title: 'Lagos Headquarters',
        lines: ['5 Jeremiah Ugwu Street, Off Babatunde Anjous', 'Lekki Phase 1, Lagos, Nigeria'],
      },
    ],
    Portugal: [
      {
        title: 'Lisboa',
        lines: ['Avenida da Liberdade, 245, 5º', '1250-143 Lisboa, Portugal'],
      },
    ],
    Brasil: [
      {
        title: 'São Paulo',
        lines: ['Rua Irmã Gabriela, 51, Brooklin', 'CEP 04571-130 — São Paulo'],
      },
      {
        title: 'Data Center — AngoNAP Fortaleza',
        lines: ['Avenida Trajano de Medeiros, 1851', 'Praia do Futuro I — Fortaleza — CE', 'CEP 60.182-325'],
        phone: '+55 85 99645-4143',
      },
    ],
  };

  readonly currentAddresses = computed(() => this.addresses[this.selectedCountry()] ?? []);

  readonly regions = [
    { value: 'África Austral', labelKey: 'africa_austral_oriental_option' },
    { value: 'África Subsaariana', labelKey: 'africa_subsariana_option' },
    { value: 'África Ocidental', labelKey: 'africa_ocidental_option' },
    { value: 'América do Norte', labelKey: 'america_norte_option' },
    { value: 'América Latina', labelKey: 'america_latina_option' },
    { value: 'Portugal', labelKey: 'europa_option' },
  ] as const;

  readonly departments = [
    { value: 'vendas', labelKey: 'vendas_option' },
    { value: 'procurement', labelKey: 'procurement_option' },
    { value: 'recursos_humanos', labelKey: 'recursos_humanos_option' },
    { value: 'suporte', labelKey: 'suporte_option' },
    { value: 'outro', labelKey: 'outro_departamento_option' },
  ] as const;

  readonly contactForm: FormGroup = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    phone: ['', [Validators.required, Validators.pattern(/^\+[0-9()\-]+$/), Validators.minLength(6)]],
    region: ['', Validators.required],
    department: ['', Validators.required],
    companyName: [''],
    companyPosition: [''],
    email: [
      '',
      [
        Validators.required,
        Validators.email,
        Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/),
      ],
    ],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  useLanguage(language: string): void {
    this.translate.use(language);
  }

  selectCountry(country: string): void {
    this.selectedCountry.set(country);
  }

  formatTelHref(phone: string): string {
    return 'tel:' + phone.replace(/[^+\d]/g, '');
  }

  hasError(controlName: string): boolean {
    const control = this.contactForm.get(controlName);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  blockInvalidPhoneChars(event: KeyboardEvent): void {
    const controlKeys = ['Backspace', 'ArrowLeft', 'ArrowRight', 'Delete', 'Tab', 'Enter'];
    if (controlKeys.includes(event.key) || event.ctrlKey || event.metaKey) return;

    const currentValue = (this.contactForm.get('phone')?.value as string) || '';
    if (currentValue.length === 0 && event.key !== '+') {
      event.preventDefault();
      return;
    }

    if (currentValue.length > 0 && !/[0-9\-()]/.test(event.key)) {
      event.preventDefault();
    }
  }

  sanitizePhoneInput(): void {
    const phoneControl = this.contactForm.get('phone');
    if (!phoneControl) return;

    let value = (phoneControl.value as string) || '';
    if (value.length > 0 && !value.startsWith('+')) {
      value = '+' + value.replace(/[^0-9]/g, '');
    }
    value = value.replace(/[^0-9+()-]/g, '');
    phoneControl.setValue(value, { emitEvent: false });
  }

  submitForm(event: Event): void {
    event.preventDefault();
    this.contactForm.markAllAsTouched();

    if (this.contactForm.invalid) {
      this.openFeedback('validation');
      return;
    }

    this.isSubmitting.set(true);

    emailjs
      .send(
        environment.emailjs.contacto.serviceId,
        environment.emailjs.contacto.templateId,
        this.contactForm.value,
        { publicKey: environment.emailjs.contacto.publicKey }
      )
      .then(() => {
        this.isSubmitting.set(false);
        this.contactForm.reset({ region: '', department: '' });
        this.openFeedback('success');
      })
      .catch((error: EmailJSResponseStatus) => {
        console.error('Contact form submission failed:', error?.text ?? error);
        this.isSubmitting.set(false);
        this.openFeedback('error');
      });
  }

  openFeedback(state: Exclude<ContactFeedbackState, null>): void {
    this.feedbackState.set(state);
    const dialog = this.feedbackDialog?.nativeElement;
    if (dialog && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    }
  }

  closeFeedback(): void {
    const dialog = this.feedbackDialog?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    } else {
      this.onDialogClosed();
    }
  }

  onDialogClosed(): void {
    this.feedbackState.set(null);
    document.body.style.overflow = '';
  }

  onBackdropClick(event: MouseEvent): void {
    const dialog = this.feedbackDialog?.nativeElement;
    if (dialog && event.target === dialog) {
      dialog.close();
    }
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }
}
