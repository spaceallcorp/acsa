import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { PolicyLayoutComponent, PolicyTocItem } from '../../layout/policy-layout/policy-layout.component';

@Component({
  selector: 'app-politicas-seginf',
  standalone: true,
  imports: [PolicyLayoutComponent, TranslatePipe],
  templateUrl: './politicas-seginf.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PoliticasSeginfComponent {
  readonly toc: readonly PolicyTocItem[] = [
    { id: 'sec-1', number: '01', labelKey: 'infoSecurity.objective.title' },
    { id: 'sec-2', number: '02', labelKey: 'infoSecurity.scope.title' },
  ];
}
