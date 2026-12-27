import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonIcon,
  IonBadge
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  cubeOutline,
  closeOutline,
  pricetagOutline,
  layersOutline,
  cashOutline,
  checkmarkCircleOutline,
  alertCircleOutline
} from 'ionicons/icons';

import { FilaTabla } from '../tabla-datos/tabla-datos.component';

@Component({
  selector: 'app-detalle-producto',
  standalone: true,
  templateUrl: './detalle-producto.component.html',
  styleUrls: ['./detalle-producto.component.scss'],
  imports: [
    CommonModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonIcon,
    IonBadge
  ]
})
export class DetalleProductoComponent {

  @Input() producto: FilaTabla | null = null;

  @Input() mostrar = false;

  constructor() {
    addIcons({
      cubeOutline,
      closeOutline,
      pricetagOutline,
      layersOutline,
      cashOutline,
      checkmarkCircleOutline,
      alertCircleOutline
    });
  }

  @Input() cerrar!: () => void;

}