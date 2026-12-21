import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslateService, TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-angolacables',
  standalone: true,
  imports: [TranslatePipe, RouterLink],
  templateUrl: './angolacables.component.html',
  styleUrl: './angolacables.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AngolacablesComponent implements AfterViewInit {
  private readonly translate = inject(TranslateService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  @ViewChild('aboutSection') private aboutSectionRef?: ElementRef<HTMLElement>;
  @ViewChild('bgVideo') private bgVideoRef?: ElementRef<HTMLVideoElement>;
  @ViewChild('videoDialog') private videoDialogRef?: ElementRef<HTMLDialogElement>;

  readonly inView = signal(false);
  readonly bgVideoReady = signal(false);
  readonly modalOpen = signal(false);

  private reduceMotion = false;

  useLanguage(language: string): void {
    this.translate.use(language);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) {
      return;
    }

    this.reduceMotion = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const bgVideo = this.bgVideoRef?.nativeElement;
    if (bgVideo) {
      bgVideo.muted = true;
    }

    const sectionEl = this.aboutSectionRef?.nativeElement;
    if (sectionEl && typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = !!entries[0]?.isIntersecting;
          this.inView.set(visible);
          this.syncBgVideoPlayback();
        },
        { rootMargin: '180px 0px' }
      );
      observer.observe(sectionEl);
      this.destroyRef.onDestroy(() => observer.disconnect());
    } else {
      this.inView.set(true);
      this.syncBgVideoPlayback();
    }

    this.destroyRef.onDestroy(() => {
      document.body.style.overflow = '';
    });
  }

  onBgVideoPlaying(): void {
    this.bgVideoReady.set(true);
  }

  openVideoModal(): void {
    if (!this.isBrowser) {
      return;
    }

    this.modalOpen.set(true);
    this.bgVideoRef?.nativeElement.pause();

    const dialog = this.videoDialogRef?.nativeElement;
    if (dialog && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    }
  }

  closeVideoModal(): void {
    const dialog = this.videoDialogRef?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    } else {
      this.onDialogClosed();
    }
  }

  onBackdropClick(event: MouseEvent): void {
    const dialog = this.videoDialogRef?.nativeElement;
    if (dialog && event.target === dialog) {
      dialog.close();
    }
  }

  onDialogClosed(): void {
    this.modalOpen.set(false);
    if (this.isBrowser) {
      document.body.style.overflow = '';
    }
    this.syncBgVideoPlayback();
  }

  private syncBgVideoPlayback(): void {
    const bgVideo = this.bgVideoRef?.nativeElement;
    if (!bgVideo) {
      return;
    }

    if (this.inView() && !this.modalOpen() && !this.reduceMotion) {
      bgVideo.muted = true;
      bgVideo.play().catch(() => {});
    } else {
      bgVideo.pause();
    }
  }
}
