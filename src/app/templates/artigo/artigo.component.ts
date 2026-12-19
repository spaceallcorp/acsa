import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenuComponent } from '../../layout/menu/menu.component';
import { RodapeComponent } from '../../layout/rodape/rodape.component';

@Component({
  selector: 'app-artigo',
  imports: [RouterLink, MenuComponent, RodapeComponent],
  templateUrl: './artigo.component.html',
  styleUrl: './artigo.component.css'
})
export class ArtigoComponent {}
