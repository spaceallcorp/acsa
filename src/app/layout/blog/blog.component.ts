import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe, DatePipe, SlicePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { catchError, of, take } from 'rxjs';
import { map } from 'rxjs/operators';
import { BlogService } from '../../services/blog.service';
import { TruncatePipe } from '../../pipes/truncate.pipe';

@Component({
  selector: 'app-blog',
  imports: [AsyncPipe, DatePipe, SlicePipe, TranslatePipe, TruncatePipe, RouterLink],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogComponent {
  private readonly blogService = inject(BlogService);

  readonly posts$ = this.blogService.getPosts().pipe(
    take(1),
    map((posts) =>
      [...posts].sort((a, b) => {
        const dateA = a.createdAt?.toDate ? a.createdAt.toDate().getTime() : new Date(a.createdAt || 0).getTime();
        const dateB = b.createdAt?.toDate ? b.createdAt.toDate().getTime() : new Date(b.createdAt || 0).getTime();
        return dateB - dateA;
      })
    ),
    catchError(() => of([]))
  );

  constructor(private readonly translate: TranslateService) {}

  useLanguage(language: string): void {
    this.translate.use(language);
  }
}
