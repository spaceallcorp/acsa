import { Component, DestroyRef, ElementRef, OnDestroy, OnInit, ViewChild, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import emailjs, { type EmailJSResponseStatus } from '@emailjs/browser';
import { VagaService } from '../../services/vaga.service';
import { Vaga } from '../../models/vagas.models';
import { environment } from '../../../environments/environment';

export type VagaDialogMode = 'details' | 'apply';
export type ApplyStatus = 'idle' | 'success' | 'error';

@Component({
  selector: 'app-vagas-listar',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, TranslatePipe],
  templateUrl: './vagas-listar.component.html',
  styleUrl: './vagas-listar.component.css',
})
export class VagasListarComponent implements OnInit, OnDestroy {
  private readonly vagaService = inject(VagaService);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);

  @ViewChild('vagaDialog') private vagaDialog?: ElementRef<HTMLDialogElement>;

  readonly vagas = signal<Vaga[]>([]);
  readonly isLoading = signal(true);
  readonly loadError = signal(false);

  readonly searchTerm = signal('');
  readonly selectedDept = signal('all');

  readonly selectedVaga = signal<Vaga | null>(null);
  readonly dialogMode = signal<VagaDialogMode>('details');
  readonly isSending = signal(false);
  readonly applyStatus = signal<ApplyStatus>('idle');

  readonly departments = computed(() => {
    const set = new Set<string>();
    for (const v of this.vagas()) {
      const dept = (v.departamento || '').trim();
      if (dept) set.add(dept);
    }
    return [...set].sort((a, b) => a.localeCompare(b));
  });

  readonly filteredVagas = computed(() => {
    const q = this.searchTerm().trim().toLowerCase();
    const dept = this.selectedDept();
    return this.vagas().filter(v => {
      const matchesDept = dept === 'all' || (v.departamento || '').trim() === dept;
      if (!matchesDept) return false;
      if (!q) return true;
      const haystack = `${v.posicao || ''} ${v.departamento || ''}`.toLowerCase();
      return haystack.includes(q);
    });
  });

  readonly contactForm: FormGroup = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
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

  ngOnInit(): void {
    this.vagaService
      .getVagas()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: list => {
          this.vagas.set(list ?? []);
          this.isLoading.set(false);
          this.loadError.set(false);
        },
        error: err => {
          console.error('Erro ao carregar vagas:', err);
          this.isLoading.set(false);
          this.loadError.set(true);
        },
      });
  }

  onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }

  selectDepartment(dept: string): void {
    this.selectedDept.set(dept);
  }

  clearFilters(): void {
    this.searchTerm.set('');
    this.selectedDept.set('all');
  }

  openVaga(vaga: Vaga): void {
    this.selectedVaga.set(vaga);
    this.dialogMode.set('details');
    this.applyStatus.set('idle');
    this.contactForm.reset();

    const dialog = this.vagaDialog?.nativeElement;
    if (dialog && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    }
  }

  switchToApply(): void {
    this.dialogMode.set('apply');
    this.applyStatus.set('idle');
  }

  switchToDetails(): void {
    this.dialogMode.set('details');
    this.applyStatus.set('idle');
  }

  closeDialog(): void {
    const dialog = this.vagaDialog?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    } else {
      this.onDialogClosed();
    }
  }

  onDialogClosed(): void {
    this.selectedVaga.set(null);
    this.dialogMode.set('details');
    this.applyStatus.set('idle');
    this.isSending.set(false);
    document.body.style.overflow = '';
  }

  onBackdropClick(event: MouseEvent): void {
    const dialog = this.vagaDialog?.nativeElement;
    if (dialog && event.target === dialog) {
      dialog.close();
    }
  }

  hasError(controlName: string): boolean {
    const control = this.contactForm.get(controlName);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  getSafeContent(vaga: Vaga): SafeHtml {
    const raw = vaga.content?.trim();
    if (!raw) {
      return this.sanitizer.bypassSecurityTrustHtml('<p>Detalhes disponíveis mediante contacto com a equipa de Recursos Humanos.</p>');
    }
    return this.sanitizer.bypassSecurityTrustHtml(this.normalizeProseHtml(raw));
  }

  private normalizeProseHtml(html: string): string {
    if (typeof DOMParser === 'undefined') return html;
    const doc = new DOMParser().parseFromString(html, 'text/html');
    doc.body.querySelectorAll<HTMLElement>('[style]').forEach(el => {
      el.style.removeProperty('color');
      el.style.removeProperty('background');
      el.style.removeProperty('background-color');
      if (!el.getAttribute('style')?.trim()) {
        el.removeAttribute('style');
      }
    });
    return doc.body.innerHTML;
  }

  submitForm(event: Event): void {
    event.preventDefault();
    if (this.isSending()) return;

    this.contactForm.markAllAsTouched();
    if (this.contactForm.invalid) return;

    this.isSending.set(true);
    this.applyStatus.set('idle');

    const formData = {
      ...this.contactForm.value,
      position: this.selectedVaga()?.posicao ?? '',
    };

    emailjs
      .send(
        environment.emailjs.vagas.serviceId,
        environment.emailjs.vagas.templateId,
        formData,
        { publicKey: environment.emailjs.vagas.publicKey }
      )
      .then(() => {
        this.applyStatus.set('success');
        this.contactForm.reset();
      })
      .catch((error: EmailJSResponseStatus) => {
        console.error('Falha ao enviar candidatura:', error?.text ?? error);
        this.applyStatus.set('error');
      })
      .finally(() => {
        this.isSending.set(false);
      });
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }
}
