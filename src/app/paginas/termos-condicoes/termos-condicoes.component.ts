import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { PolicyLayoutComponent, PolicyTocItem } from '../../layout/policy-layout/policy-layout.component';

@Component({
  selector: 'app-termos-condicoes',
  standalone: true,
  imports: [PolicyLayoutComponent, TranslatePipe, RouterLink],
  templateUrl: './termos-condicoes.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TermosCondicoesComponent {
  readonly updatedDate = '2026-12-23';

  readonly toc: readonly PolicyTocItem[] = [
    { id: 'sec-1', number: '01', labelKey: 'terms.s1.title' },
    { id: 'sec-2', number: '02', labelKey: 'terms.s2.title' },
    { id: 'sec-3', number: '03', labelKey: 'terms.s3.title' },
    { id: 'sec-4', number: '04', labelKey: 'terms.s4.title' },
    { id: 'sec-5', number: '05', labelKey: 'terms.s5.title' },
    { id: 'sec-6', number: '06', labelKey: 'terms.s6.title' },
    { id: 'sec-7', number: '07', labelKey: 'terms.s7.title' },
    { id: 'sec-8', number: '08', labelKey: 'terms.s8.title' },
    { id: 'sec-9', number: '09', labelKey: 'terms.s9.title' },
  ];
}
