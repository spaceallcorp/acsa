import { Component, inject, OnInit, OnDestroy, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AsyncPipe, DatePipe } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { TranslateService, TranslatePipe } from '@ngx-translate/core';
import { Subscription, of } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';

import { BlogService } from '../../services/blog.service';
import { SeoService } from '../../services/seo.service';
import { TruncatePipe } from '../../pipes/truncate.pipe';
import { Post } from '../../models/posts.models';
import { MenuComponent } from '../menu/menu.component';
import { RodapeComponent } from '../rodape/rodape.component';

@Component({
  selector: 'app-artigo',
  standalone: true,
  imports: [RouterLink, AsyncPipe, DatePipe, TruncatePipe, MenuComponent, RodapeComponent, TranslatePipe],
  templateUrl: './artigo.component.html',
  styleUrl: './artigo.component.css',
})
export class ArtigoComponent implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly blogService = inject(BlogService);
  private readonly seo = inject(SeoService);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly translate = inject(TranslateService);

  post: Post | null = null;
  safeContent: SafeHtml = '';
  readingMinutes = 1;
  readonly loading = signal(true);
  readonly notFound = signal(false);
  readonly linkCopied = signal(false);

  readonly posts$ = this.blogService.getPosts();

  private routeSub?: Subscription;
  private copyTimer?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    this.translate.setDefaultLang('pt');
    this.translate.use(this.translate.currentLang || 'pt');

    this.routeSub = this.route.params
      .pipe(
        switchMap((params) => {
          const postId = params['id'];
          this.loading.set(true);
          this.notFound.set(false);
          this.post = null;
          this.safeContent = '';

          if (!postId) {
            this.loading.set(false);
            this.notFound.set(true);
            return of(null);
          }

          return this.blogService.getPostById(postId).pipe(
            catchError(() => {
              this.notFound.set(true);
              return of(null);
            })
          );
        })
      )
      .subscribe((data) => {
        this.loading.set(false);
        if (!data) {
          this.notFound.set(true);
          this.seo.update({
            title: 'Artigo não encontrado | Angola Cables',
            noindex: true,
            path: `/artigo/${this.route.snapshot.params['id'] || ''}`,
          });
          return;
        }

        this.post = data;
        this.notFound.set(false);

        if (data.content) {
          this.safeContent = this.sanitizer.bypassSecurityTrustHtml(this.normalizeProseHtml(data.content));
          this.readingMinutes = this.estimateReadingMinutes(data.content);
        } else {
          this.readingMinutes = 1;
        }

        if (data.title) {
          const postId = this.route.snapshot.params['id'];
          const rawDate = (data as any).createdAt;
          let datePublished: string | undefined;
          if (rawDate?.toDate) {
            datePublished = rawDate.toDate().toISOString();
          } else if (rawDate instanceof Date) {
            datePublished = rawDate.toISOString();
          } else if (typeof rawDate === 'string' && !Number.isNaN(Date.parse(rawDate))) {
            datePublished = new Date(rawDate).toISOString();
          }

          this.seo.update({
            title: this.seo.formatTitle(data.title),
            description: (data as any).excerpt || (data as any).summary || data.content,
            image: data.imageUrl || (data as any).image || (data as any).coverImage,
            path: `/artigo/${postId}`,
            type: 'article',
            authorName: data.author || undefined,
            datePublished,
          });
        }
      });
  }

  copyArticleLink(): void {
    if (typeof window === 'undefined' || !navigator?.clipboard) {
      return;
    }

    navigator.clipboard.writeText(window.location.href).then(() => {
      this.linkCopied.set(true);
      if (this.copyTimer) {
        clearTimeout(this.copyTimer);
      }
      this.copyTimer = setTimeout(() => this.linkCopied.set(false), 2400);
    }).catch(() => {});
  }

  useLanguage(language: string): void {
    this.translate.use(language);
  }

  ngOnDestroy(): void {
    this.routeSub?.unsubscribe();
    if (this.copyTimer) {
      clearTimeout(this.copyTimer);
    }
  }

  private normalizeProseHtml(html: string): string {
    if (typeof DOMParser === 'undefined') {
      return html;
    }

    const doc = new DOMParser().parseFromString(html, 'text/html');
    doc.body.querySelectorAll<HTMLElement>('*').forEach((el) => {
      el.style.removeProperty('color');
      el.style.removeProperty('background');
      el.style.removeProperty('background-color');
      el.removeAttribute('color');
    });
    return doc.body.innerHTML;
  }

  private estimateReadingMinutes(html: string): number {
    const plainText = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (!plainText) {
      return 1;
    }
    const words = plainText.split(' ').length;
    return Math.max(1, Math.round(words / 200));
  }
}
