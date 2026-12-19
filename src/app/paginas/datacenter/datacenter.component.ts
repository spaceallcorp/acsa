import { Component, ElementRef, OnDestroy, ViewChild, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { MenuComponent } from '../../layout/menu/menu.component';
import { RodapeComponent } from '../../layout/rodape/rodape.component';
import { Ad2Component } from '../../layout/ad2/ad2.component';

@Component({
  selector: 'app-datacenter',
  imports: [
    TranslatePipe,
    RouterLink,
    MenuComponent,
    RodapeComponent,
    ReactiveFormsModule,
    Ad2Component,
  ],
  templateUrl: './datacenter.component.html',
  styleUrl: './datacenter.component.css',
})
export class DatacenterComponent implements OnDestroy {
  @ViewChild('visitDialog')
  private visitDialog?: ElementRef<HTMLDialogElement>;

  readonly visitModalOpen = signal(false);
  readonly visitForm: FormGroup;

  constructor(
    private readonly translate: TranslateService,
    private readonly fb: FormBuilder,
    private readonly router: Router
  ) {
    this.visitForm = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(2)]],
      email: [
        '',
        [
          Validators.required,
          Validators.email,
          Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/),
        ],
      ],
      datacenter: ['angonap2', Validators.required],
    });
  }

  useLanguage(language: string): void {
    this.translate.use(language);
  }

  openVisitModal(): void {
    const dialog = this.visitDialog?.nativeElement;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    this.visitModalOpen.set(true);
    this.setBodyScrollLock(true);
  }

  closeVisitModal(): void {
    const dialog = this.visitDialog?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    }
    this.visitModalOpen.set(false);
    this.setBodyScrollLock(false);
  }

  onVisitDialogClosed(): void {
    this.visitModalOpen.set(false);
    this.setBodyScrollLock(false);
  }

  onVisitBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeVisitModal();
    }
  }

  submitForm(event: Event): void {
    event.preventDefault();
    this.visitForm.markAllAsTouched();

    if (this.visitForm.invalid) {
      return;
    }

    this.closeVisitModal();
    this.router.navigate(['/angonap2']);
  }

  ngOnDestroy(): void {
    const dialog = this.visitDialog?.nativeElement;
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
