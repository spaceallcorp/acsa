import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { PolicyLayoutComponent, PolicyTocItem } from '../../layout/policy-layout/policy-layout.component';

@Component({
  selector: 'app-sgi',
  standalone: true,
  imports: [PolicyLayoutComponent, TranslatePipe],
  templateUrl: './sgi.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SgiComponent {
  readonly toc: readonly PolicyTocItem[] = [
    { id: 'sec-1', number: '01', labelKey: 'policies.sgi.scope.title' },
    { id: 'sec-2', number: '02', labelKey: 'policies.sgi.certifications.title' },
    { id: 'sec-3', number: '03', labelKey: 'policies.sgi.principles.title' },
    { id: 'sec-4', number: '04', labelKey: 'policies.sgi.security.title' },
    { id: 'sec-5', number: '05', labelKey: 'policies.sgi.serviceManagement.title' },
    { id: 'sec-6', number: '06', labelKey: 'policies.sgi.privacy.title' },
    { id: 'sec-7', number: '07', labelKey: 'policies.sgi.ethics.title' },
    { id: 'sec-8', number: '08', labelKey: 'policies.sgi.environment.title' },
  ];
}
