import { Component, inject } from '@angular/core';
import { AsyncPipe, DatePipe, SlicePipe } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { NoticiaService } from '../../services/noticia.service';

@Component({
  selector: 'app-noticias-listar',
  imports: [AsyncPipe, DatePipe, SlicePipe],
  templateUrl: './noticias-listar.component.html',
  styleUrl: './noticias-listar.component.css'
})
export class NoticiasListarComponent {
  private readonly noticiaService = inject(NoticiaService);
  readonly noticias$ = this.noticiaService.getNoticias();

  constructor(private readonly translate: TranslateService) {}

  useLanguage(language: string): void {
    this.translate.use(language);
  }
}
