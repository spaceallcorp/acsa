import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { PolicyLayoutComponent, PolicyTocItem } from '../../layout/policy-layout/policy-layout.component';

@Component({
  selector: 'app-politicas-id-duediligence',
  standalone: true,
  imports: [PolicyLayoutComponent, TranslatePipe],
  templateUrl: './politicas-id-duediligence.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PoliticasIdDuediligenceComponent {
  readonly toc: readonly PolicyTocItem[] = [
    { id: 'sec-1', number: '01', labelKey: 'customer.dueDiligence.objective.title' },
    { id: 'sec-2', number: '02', labelKey: 'customer.dueDiligence.scope.title' },
  ];
}
