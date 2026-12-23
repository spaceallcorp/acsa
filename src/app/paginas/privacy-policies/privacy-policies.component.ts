import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { PolicyLayoutComponent, PolicyTocItem } from '../../layout/policy-layout/policy-layout.component';

@Component({
  selector: 'app-privacy-policies',
  standalone: true,
  imports: [PolicyLayoutComponent, TranslatePipe],
  templateUrl: './privacy-policies.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrivacyPoliciesComponent {
  readonly toc: readonly PolicyTocItem[] = [
    { id: 'sec-1', number: '01', labelKey: 'privacy.policies.purpose.title' },
    { id: 'sec-2', number: '02', labelKey: 'privacy.policies.scope.title' },
    { id: 'sec-3', number: '03', labelKey: 'privacy.policies.personalData.title' },
    { id: 'sec-4', number: '04', labelKey: 'privacy.policies.otherInfo.title' },
    { id: 'sec-5', number: '05', labelKey: 'privacy.policies.dataUse.title' },
    { id: 'sec-6', number: '06', labelKey: 'privacy.policies.analytics.title' },
    { id: 'sec-7', number: '07', labelKey: 'privacy.policies.consent.title' },
    { id: 'sec-8', number: '08', labelKey: 'privacy.policies.retention.title' },
    { id: 'sec-9', number: '09', labelKey: 'privacy.policies.sharing.title' },
    { id: 'sec-10', number: '10', labelKey: 'privacy.policies.cookies.title' },
    { id: 'sec-11', number: '11', labelKey: 'privacy.policies.changes.title' },
    { id: 'sec-12', number: '12', labelKey: 'privacy.policies.disclaimer.title' },
    { id: 'sec-13', number: '13', labelKey: 'privacy.policies.dpo.title' },
  ];
}
