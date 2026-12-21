import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { catchError, of, take } from 'rxjs';
import { EventoService } from '../../services/evento.service';

@Component({
  selector: 'app-eventos',
  imports: [AsyncPipe, TranslatePipe, RouterLink],
  templateUrl: './eventos.component.html',
  styleUrl: './eventos.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventosComponent {
  private readonly eventoService = inject(EventoService);
  readonly eventos$ = this.eventoService.getEventos().pipe(
    take(1),
    catchError(() => of([]))
  );

  constructor(private readonly translate: TranslateService) {}

  useLanguage(language: string): void {
    this.translate.use(language);
  }
}
