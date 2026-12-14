
import { Component, EventEmitter, Input, Output } from '@angular/core';

import {
  IonSearchbar,
  IonIcon
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import { searchOutline } from 'ionicons/icons';

@Component({
  selector: 'app-buscador',
  standalone: true,
  imports: [
    IonSearchbar,
    IonIcon
  ],
  templateUrl: './buscador.component.html',
  styleUrls: ['./buscador.component.scss']
})
export class BuscadorComponent {

  @Input() placeholder = 'Buscar productos, usuarios...';

  @Input() valor = '';

  @Output() buscar = new EventEmitter<string>();

  constructor() {
    addIcons({
      searchOutline
    });
  }

  buscarTexto(evento: CustomEvent): void {
    const texto = (evento.detail as { value?: string }).value ?? '';

    this.valor = texto;
    this.buscar.emit(texto);
  }

}
