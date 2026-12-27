
import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  IonButton,
  IonIcon,
  IonChip,
  IonLabel
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  personOutline,
  mailOutline,
  businessOutline,
  shieldCheckmarkOutline,
  closeOutline,
  checkmarkCircleOutline,
  closeCircleOutline
} from 'ionicons/icons';

import { UsuarioFormulario } from '../formulario-usuario/formulario-usuario.component';

@Component({
  selector: 'app-detalle-usuario',
  standalone: true,
  templateUrl: './detalle-usuario.component.html',
  styleUrls: ['./detalle-usuario.component.scss'],
  imports: [
    IonButton,
    IonIcon,
    IonChip,
    IonLabel
  ]
})
export class DetalleUsuarioComponent {

  @Input() usuario: UsuarioFormulario | null = null;

  @Output() cerrar = new EventEmitter<void>();

  constructor() {
    addIcons({
      personOutline,
      mailOutline,
      businessOutline,
      shieldCheckmarkOutline,
      closeOutline,
      checkmarkCircleOutline,
      closeCircleOutline
    });
  }

  cerrarDetalle(): void {
    this.cerrar.emit();
  }
}
