
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  cashOutline,
  receiptOutline,
  trendingUpOutline,
  peopleOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-resumen-venta',
  standalone: true,
  templateUrl: './resumen-venta.component.html',
  styleUrls: ['./resumen-venta.component.scss'],
  imports: [CommonModule, IonIcon]
})
export class ResumenVentaComponent {

  @Input() titulo = 'Total de ventas';
  @Input() valor = 0;
  @Input() cantidad = 0;
  @Input() descripcion = '';
  @Input() tipo: 'dinero' | 'cantidad' = 'dinero';

  constructor() {
    addIcons({
      cashOutline,
      receiptOutline,
      trendingUpOutline,
      peopleOutline
    });
  }

  get icono(): string {
    switch (this.titulo) {
      case 'Total de ventas':
        return 'cash-outline';
      case 'Número de ventas':
        return 'receipt-outline';
      case 'Ventas promedio':
        return 'trending-up-outline';
      case 'Clientes atendidos':
        return 'people-outline';
      default:
        return 'cash-outline';
    }
  }
}
