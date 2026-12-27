
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonButton,
  IonIcon
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  closeOutline,
  businessOutline,
  mailOutline,
  callOutline,
  locationOutline,
  personOutline,
  documentTextOutline,
  storefrontOutline
} from 'ionicons/icons';

import { ProveedorFormulario } from '../formulario-proveedor/formulario-proveedor.component';

@Component({
  selector: 'app-detalle-proveedor',
  templateUrl: './detalle-proveedor.component.html',
  styleUrls: ['./detalle-proveedor.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonButton,
    IonIcon
  ]
})
export class DetalleProveedorComponent {

  @Input() proveedor: ProveedorFormulario | null = null;

  @Output() cerrar = new EventEmitter<void>();

  constructor() {
    addIcons({
      closeOutline,
      businessOutline,
      mailOutline,
      callOutline,
      locationOutline,
      personOutline,
      documentTextOutline,
      storefrontOutline
    });
  }

  cerrarDetalle(): void {
    this.cerrar.emit();
  }
}
