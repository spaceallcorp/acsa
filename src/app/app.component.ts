import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationStart,
  Router,
  RouterOutlet,
} from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { CookiesComponent } from './layout/cookies/cookies.component';
import { SeoService } from './services/seo.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CookiesComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  title = 'Angola Cables';

  private readonly translate = inject(TranslateService);
  private readonly seo = inject(SeoService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly navVisible = signal(false);
  readonly navProgress = signal(0);

  private rampTimer1: ReturnType<typeof setTimeout> | null = null;
  private rampTimer2: ReturnType<typeof setTimeout> | null = null;
  private hideTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.seo.init();
    this.seo.setLanguage(this.translate.currentLang || 'pt');

    this.translate.onLangChange
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((event) => {
        this.seo.setLanguage(event.lang);
      });

    this.router.events
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((event) => {
        if (event instanceof NavigationStart) {
          this.startProgress();
        } else if (
          event instanceof NavigationEnd ||
          event instanceof NavigationCancel ||
          event instanceof NavigationError
        ) {
          this.completeProgress();
        }
      });

    this.destroyRef.onDestroy(() => this.clearTimers());
  }

  private startProgress(): void {
    this.clearTimers();
    this.navVisible.set(true);
    this.navProgress.set(22);

    this.rampTimer1 = setTimeout(() => this.navProgress.set(64), 140);
    this.rampTimer2 = setTimeout(() => this.navProgress.set(86), 520);
  }

  private completeProgress(): void {
    this.clearTimers();
    if (!this.navVisible()) return;

    this.navProgress.set(100);
    this.hideTimer = setTimeout(() => {
      this.navVisible.set(false);
      this.navProgress.set(0);
    }, 260);
  }

  private clearTimers(): void {
    if (this.rampTimer1) { clearTimeout(this.rampTimer1); this.rampTimer1 = null; }
    if (this.rampTimer2) { clearTimeout(this.rampTimer2); this.rampTimer2 = null; }
    if (this.hideTimer) { clearTimeout(this.hideTimer); this.hideTimer = null; }
  }
}
