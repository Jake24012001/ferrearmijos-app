
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonButton, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';

import {
  closeOutline,
  personOutline,
  cardOutline,
  callOutline,
  mailOutline,
  locationOutline
} from 'ionicons/icons';

import { ClienteFormulario } from '../formulario-cliente/formulario-cliente.component';

@Component({
  selector: 'app-detalle-cliente',
  templateUrl: './detalle-cliente.component.html',
  styleUrls: ['./detalle-cliente.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonButton,
    IonIcon
  ]
})
export class DetalleClienteComponent {

  @Input() cliente: ClienteFormulario | null = null;

  @Output() cerrar = new EventEmitter<void>();

  constructor() {
    addIcons({
      closeOutline,
      personOutline,
      cardOutline,
      callOutline,
      mailOutline,
      locationOutline
    });
  }

  cerrarDetalle(): void {
    this.cerrar.emit();
  }
}
