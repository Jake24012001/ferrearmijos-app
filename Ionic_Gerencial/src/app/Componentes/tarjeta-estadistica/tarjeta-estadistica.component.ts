
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';

import {
  cashOutline,
  peopleOutline,
  cubeOutline,
  businessOutline,
  trendingUpOutline,
  receiptOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-tarjeta-estadistica',
  templateUrl: './tarjeta-estadistica.component.html',
  styleUrls: ['./tarjeta-estadistica.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonIcon
  ]
})
export class TarjetaEstadisticaComponent {

  @Input() titulo = 'Indicador';
  @Input() valor: string | number = 0;
  @Input() descripcion = '';
  @Input() icono = 'receipt-outline';
  @Input() color = 'verde';
  @Input() tendencia = '';

  constructor() {
    addIcons({
      cashOutline,
      peopleOutline,
      cubeOutline,
      businessOutline,
      trendingUpOutline,
      receiptOutline
    });
  }
}
