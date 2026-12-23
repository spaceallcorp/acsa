import { ChangeDetectionStrategy, Component, Input, ViewEncapsulation } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { MenuComponent } from '../menu/menu.component';
import { RodapeComponent } from '../rodape/rodape.component';

export interface PolicyTocItem {
  readonly id: string;
  readonly number?: string;
  readonly labelKey: string;
}

interface PolicyNavLink {
  readonly path: string;
  readonly labelKey: string;
}

@Component({
  selector: 'app-policy-layout',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, TranslatePipe, MenuComponent, RodapeComponent],
  templateUrl: './policy-layout.component.html',
  styleUrl: './policy-layout.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class PolicyLayoutComponent {
  @Input({ required: true }) titleKey!: string;
  @Input() categoryKey = 'policy.ui.category_governance';
  @Input() summaryKey?: string;
  @Input() toc: readonly PolicyTocItem[] = [];
  @Input() updatedLabelKey?: string;
  @Input() updatedValue?: string;
  @Input() footerNoteKey?: string;

  readonly policyLinks: readonly PolicyNavLink[] = [
    { path: '/termos-condicoes', labelKey: 'termos.condicoes' },
    { path: '/privacy-policies', labelKey: 'privacy.policies.title' },
    { path: '/cookies-policies', labelKey: 'policies.cookies.title' },
    { path: '/sgi', labelKey: 'policies.sgi.title' },
    { path: '/anti', labelKey: 'policies.anti.title' },
    { path: '/politicas-cont-negocios', labelKey: 'policies.bcm.title' },
    { path: '/politicas-contrat', labelKey: 'procurement.policy.title' },
    { path: '/politicas-id-dued', labelKey: 'customer.dueDiligence.policy.title' },
    { path: '/politicas-seginf', labelKey: 'infoSecurity.policy.title' },
  ];

  scrollToSection(id: string, event: Event): void {
    event.preventDefault();
    if (typeof document === 'undefined') return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  printDocument(): void {
    if (typeof window !== 'undefined' && typeof window.print === 'function') {
      window.print();
    }
  }
}
