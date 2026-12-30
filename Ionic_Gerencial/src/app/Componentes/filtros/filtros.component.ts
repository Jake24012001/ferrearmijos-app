
import { Component, EventEmitter, Input, Output } from '@angular/core';

import {
  IonSelect,
  IonSelectOption,
  IonButton,
  IonIcon,
  IonLabel
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  chevronDownOutline,
  chevronUpOutline,
  filterOutline,
  refreshOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-filtros',
  standalone: true,
  imports: [
    IonSelect,
    IonSelectOption,
    IonButton,
    IonIcon,
    IonLabel
  ],
  templateUrl: './filtros.component.html',
  styleUrls: ['./filtros.component.scss']
})
export class FiltrosComponent {

  // Opciones disponibles para el filtro
  @Input() opciones: string[] = [
    'Todos',
    'Activo',
    'Inactivo'
  ];

  // Etiqueta del selector
  @Input() etiqueta = 'Estado';

  // Valor seleccionado inicialmente
  @Input() valorSeleccionado = 'Todos';

  // Evento que comunica el filtro seleccionado
  @Output() filtroChange = new EventEmitter<string>();

  constructor() {
    addIcons({
      chevronDownOutline,
      chevronUpOutline,
      filterOutline,
      refreshOutline
    });
  }

  // Cambiar el filtro seleccionado
  cambiarFiltro(evento: CustomEvent): void {

    const valor = evento.detail?.value ?? '';

    this.valorSeleccionado = valor;

    this.filtroChange.emit(valor);
  }

  // Restablecer el filtro
  limpiarFiltro(): void {

    const opcionInicial = this.opciones.includes('Todos')
      ? 'Todos'
      : this.opciones[0] ?? '';

    this.valorSeleccionado = opcionInicial;

    this.filtroChange.emit(opcionInicial);
  }

}
