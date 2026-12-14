
import { Component, Input } from '@angular/core';
import {
  IonCard,
  IonCardContent,
  IonIcon
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  cubeOutline,
  peopleOutline,
  cartOutline,
  cashOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-tarjeta-estadistica',
  templateUrl: './tarjeta-estadistica.component.html',
  styleUrls: ['./tarjeta-estadistica.component.scss'],
  standalone: true,
  imports: [
    IonCard,
    IonCardContent,
    IonIcon
  ]
})
export class TarjetaEstadisticaComponent {

  @Input() titulo: string = 'Estadística';
  @Input() valor: string = '0';
  @Input() descripcion: string = 'Sin información';
  @Input() icono: string = 'cube-outline';
  @Input() color: string = 'verde';

  constructor() {
    addIcons({
      cubeOutline,
      peopleOutline,
      cartOutline,
      cashOutline
    });
  }
}
