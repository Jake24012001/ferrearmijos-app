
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

  @Input() opciones: string[] = [
    'Todos',
    'Activo',
    'Inactivo'
  ];

  @Input() etiqueta = 'Estado';

  @Input() valorSeleccionado = 'Todos';

  @Output() filtroChange = new EventEmitter<string>();

  constructor() {
    addIcons({
      filterOutline,
      refreshOutline
    });
  }

  cambiarFiltro(evento: CustomEvent): void {
    this.valorSeleccionado = evento.detail.value;
    this.filtroChange.emit(this.valorSeleccionado);
  }

  limpiarFiltro(): void {
    this.valorSeleccionado = 'Todos';
    this.filtroChange.emit('Todos');
  }
}
