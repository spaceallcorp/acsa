import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenuComponent } from '../../../layout/menu/menu.component';
import { RodapeComponent } from '../../../layout/rodape/rodape.component';

@Component({
  selector: 'app-cloud2-montagem',
  imports: [MenuComponent, RodapeComponent, RouterLink],
  templateUrl: './cloud2-montagem.component.html',
  styleUrl: './cloud2-montagem.component.css'
})
export class Cloud2MontagemComponent {

}
