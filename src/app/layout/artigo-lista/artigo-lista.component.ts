import { Component, inject } from '@angular/core';
import { AsyncPipe, DatePipe, SlicePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { map } from 'rxjs/operators';
import { BlogService } from '../../services/blog.service';
import { TruncatePipe } from '../../pipes/truncate.pipe';

@Component({
  selector: 'app-artigo-lista',
  standalone: true,
  imports: [AsyncPipe, DatePipe, SlicePipe, TruncatePipe, RouterLink],
  templateUrl: './artigo-lista.component.html',
  styleUrl: './artigo-lista.component.css',
})
export class ArtigoListaComponent {
  private readonly blogService = inject(BlogService);

  readonly posts$ = this.blogService.getPosts().pipe(
    map((posts) =>
      [...posts].sort((a, b) => {
        const dateA = a.createdAt?.toDate ? a.createdAt.toDate().getTime() : new Date(a.createdAt || 0).getTime();
        const dateB = b.createdAt?.toDate ? b.createdAt.toDate().getTime() : new Date(b.createdAt || 0).getTime();
        return dateB - dateA;
      })
    )
  );

  constructor(private readonly translate: TranslateService) {
    this.translate.setDefaultLang('pt');
    this.translate.use(this.translate.currentLang || 'pt');
  }

  useLanguage(language: string): void {
    this.translate.use(language);
  }
}
