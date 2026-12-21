import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenuComponent } from '../../../layout/menu/menu.component';
import { RodapeComponent } from '../../../layout/rodape/rodape.component';

@Component({
  selector: 'app-cibersec',
  imports: [MenuComponent, RodapeComponent, RouterLink],
  templateUrl: './cibersec.component.html',
  styleUrl: './cibersec.component.css'
})
export class CibersecComponent {

}
