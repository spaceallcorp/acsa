import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RodapeComponent } from '../../../layout/rodape/rodape.component';
import { MenuComponent } from '../../../layout/menu/menu.component';

@Component({
  selector: 'app-iptransit',
  imports: [RodapeComponent, MenuComponent, RouterLink],
  templateUrl: './iptransit.component.html',
  styleUrl: './iptransit.component.css'
})
export class IptransitComponent {

}
