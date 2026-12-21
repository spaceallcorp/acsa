import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenuComponent } from '../../layout/menu/menu.component';
import { RodapeComponent } from '../../layout/rodape/rodape.component';

@Component({
  selector: 'app-angonap2',
  standalone: true,
  imports: [MenuComponent, RodapeComponent, RouterLink],
  templateUrl: './angonap2.component.html',
  styleUrl: './angonap2.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Angonap2Component {}
