import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { PolicyLayoutComponent, PolicyTocItem } from '../../layout/policy-layout/policy-layout.component';

@Component({
  selector: 'app-anti',
  standalone: true,
  imports: [PolicyLayoutComponent, TranslatePipe],
  templateUrl: './anti.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AntiComponent {
  readonly toc: readonly PolicyTocItem[] = [
    { id: 'sec-1', number: '01', labelKey: 'policies.anti.section1.title' },
    { id: 'sec-2', number: '02', labelKey: 'policies.anti.section2.title' },
    { id: 'sec-3', number: '03', labelKey: 'policies.anti.section3.title' },
  ];
}
