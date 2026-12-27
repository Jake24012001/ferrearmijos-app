
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonButton, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';

import {
  closeOutline,
  businessOutline,
  locationOutline,
  callOutline,
  mailOutline,
  personOutline
} from 'ionicons/icons';

import { SucursalFormulario } from '../formulario-sucursal/formulario-sucursal.component';

@Component({
  selector: 'app-detalle-sucursal',
  templateUrl: './detalle-sucursal.component.html',
  styleUrls: ['./detalle-sucursal.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonButton,
    IonIcon
  ]
})
export class DetalleSucursalComponent {

  @Input() sucursal: SucursalFormulario | null = null;

  @Output() cerrar = new EventEmitter<void>();

  constructor() {
    addIcons({
      closeOutline,
      businessOutline,
      locationOutline,
      callOutline,
      mailOutline,
      personOutline
    });
  }

  cerrarDetalle(): void {
    this.cerrar.emit();
  }
}
