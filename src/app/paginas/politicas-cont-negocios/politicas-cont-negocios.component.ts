import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { PolicyLayoutComponent, PolicyTocItem } from '../../layout/policy-layout/policy-layout.component';

@Component({
  selector: 'app-politicas-cont-negocios',
  standalone: true,
  imports: [PolicyLayoutComponent, TranslatePipe],
  templateUrl: './politicas-cont-negocios.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PoliticasContNegociosComponent {
  readonly bcmUpdatedDate = 'Março 2026';

  readonly toc: readonly PolicyTocItem[] = [
    { id: 'sec-1', number: '01', labelKey: 'policies.bcm.objective.title' },
    { id: 'sec-2', number: '02', labelKey: 'policies_bcm_scope_title' },
    { id: 'sec-3', number: '03', labelKey: 'policies_bcm_principles_title' },
  ];
}
