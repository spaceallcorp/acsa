import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { PolicyLayoutComponent, PolicyTocItem } from '../../layout/policy-layout/policy-layout.component';

@Component({
  selector: 'app-politicas-contrat',
  standalone: true,
  imports: [PolicyLayoutComponent, TranslatePipe],
  templateUrl: './politicas-contrat.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PoliticasContratComponent {
  readonly toc: readonly PolicyTocItem[] = [
    { id: 'sec-1', number: '01', labelKey: 'procurement.objective.title' },
    { id: 'sec-2', number: '02', labelKey: 'procurement.scope.title' },
    { id: 'sec-3', number: '03', labelKey: 'procurement.supplierRelationship.title' },
    { id: 'sec-4', number: '04', labelKey: 'procurement.communicationChannel.title' },
  ];
}
