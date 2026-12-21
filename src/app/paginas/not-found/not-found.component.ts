import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenuComponent } from '../../layout/menu/menu.component';
import { RodapeComponent } from '../../layout/rodape/rodape.component';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [MenuComponent, RodapeComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-menu></app-menu>
    <main class="nf-main">
      <div class="uk-container nf-wrap">
        <p class="nf-code">404</p>
        <h1 class="nf-title">Página não encontrada</h1>
        <p class="nf-desc">
          O endereço que procurou não existe ou foi movido. Utilize os atalhos abaixo para continuar a navegar.
        </p>
        <div class="nf-actions">
          <a routerLink="/" class="nf-btn nf-btn-primary">Voltar ao Início</a>
          <a routerLink="/conectividade" class="nf-btn nf-btn-ghost">Conectividade</a>
          <a routerLink="/cloud" class="nf-btn nf-btn-ghost">Cloud</a>
          <a routerLink="/contacto" class="nf-btn nf-btn-ghost">Contacto</a>
        </div>
      </div>
    </main>
    <app-rodape></app-rodape>
  `,
  styles: [
    `
      :host { display: block; background: #02071a; color: #f8fafc; }
      .nf-main { min-height: 72vh; display: flex; align-items: center; padding: 140px 0 84px; background: radial-gradient(60% 70% at 50% 25%, rgba(40, 193, 253, 0.14), transparent 65%), #02071a; }
      .nf-wrap { max-width: 680px; text-align: center; }
      .nf-code { margin: 0 0 8px !important; color: #28C1FD; font-size: 0.9rem; font-weight: 800; letter-spacing: 0.16em; }
      .nf-title { margin: 0 0 14px !important; color: #fff; font-size: clamp(2rem, 4vw, 3rem); font-weight: 800; line-height: 1.15; }
      .nf-desc { margin: 0 auto 28px !important; max-width: 540px; color: rgba(226, 232, 240, 0.82); font-size: 1rem; line-height: 1.65; }
      .nf-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
      .nf-btn { display: inline-flex; align-items: center; padding: 11px 20px; border-radius: 999px; font-size: 0.9rem; font-weight: 600; text-decoration: none; transition: transform 0.2s ease; }
      .nf-btn:hover { transform: translateY(-1px); text-decoration: none; }
      .nf-btn-primary { background: linear-gradient(135deg, #28C1FD 0%, #0ea5e9 100%); color: #02122b; }
      .nf-btn-ghost { background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.2); color: #fff; }
    `,
  ],
})
export class NotFoundComponent {}
