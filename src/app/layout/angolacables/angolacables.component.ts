import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslateService, TranslatePipe } from '@ngx-translate/core';

declare const UIkit: any;

@Component({
  selector: 'app-angolacables',
  standalone: true,
  imports: [CommonModule, TranslatePipe, RouterLink],
  templateUrl: './angolacables.component.html',
  styleUrl: './angolacables.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AngolacablesComponent implements AfterViewInit {
  @ViewChild('bgVideo') bgVideoRef?: ElementRef<HTMLVideoElement>;

  constructor(private translate: TranslateService) {}

  useLanguage(language: string): void {
    this.translate.use(language);
  }

  ngAfterViewInit(): void {
    const bgVideo = this.bgVideoRef?.nativeElement;
    const reduceMotion = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (bgVideo && !reduceMotion) {
      bgVideo.muted = true;
      bgVideo.play().catch(() => {});
    }

    const modalEl = document.getElementById('modal-video');
    const modal = typeof UIkit !== 'undefined' ? UIkit.modal('#modal-video') : null;
    const promoVideo = document.getElementById('promoVideo') as HTMLVideoElement | null;

    if (modal && modalEl) {
      modalEl.addEventListener('show', () => {
        bgVideo?.pause();
      });

      modalEl.addEventListener('hidden', () => {
        if (promoVideo) {
          promoVideo.pause();
          promoVideo.currentTime = 0;
        }
        if (bgVideo && !reduceMotion) {
          bgVideo.play().catch(() => {});
        }
      });
    }
  }
}
