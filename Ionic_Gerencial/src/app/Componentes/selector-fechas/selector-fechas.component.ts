
import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonButton,
  IonInput,
  IonIcon
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  calendarOutline,
  searchOutline,
  refreshOutline
} from 'ionicons/icons';

export interface FiltroFechas {
  fechaInicio: string;
  fechaFin: string;
}

@Component({
  selector: 'app-selector-fechas',
  templateUrl: './selector-fechas.component.html',
  styleUrls: ['./selector-fechas.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonButton,
    IonInput,
    IonIcon
  ]
})
export class SelectorFechasComponent {

  @Output() filtrar = new EventEmitter<FiltroFechas>();

  @Output() limpiar = new EventEmitter<void>();

  fechaInicio = '';
  fechaFin = '';

  constructor() {
    addIcons({
      calendarOutline,
      searchOutline,
      refreshOutline
    });
  }

  aplicarFiltro(): void {
    if (!this.fechaInicio || !this.fechaFin) {
      return;
    }

    if (this.fechaInicio > this.fechaFin) {
      return;
    }

    this.filtrar.emit({
      fechaInicio: this.fechaInicio,
      fechaFin: this.fechaFin
    });
  }

  limpiarFiltro(): void {
    this.fechaInicio = '';
    this.fechaFin = '';
    this.limpiar.emit();
  }
}
