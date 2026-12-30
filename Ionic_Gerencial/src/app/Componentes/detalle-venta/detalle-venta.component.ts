
import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  IonButton,
  IonIcon,
  IonChip,
  IonLabel
} from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import {
  receiptOutline,
  personOutline,
  calendarOutline,
  businessOutline,
  cashOutline,
  cartOutline,
  closeOutline
} from 'ionicons/icons';

import { VentaFormulario } from '../formulario-venta/formulario-venta.component';

@Component({
  selector: 'app-detalle-venta',
  standalone: true,
  templateUrl: './detalle-venta.component.html',
  styleUrls: ['./detalle-venta.component.scss'],
  imports: [
    CommonModule,
    IonButton,
    IonIcon,
    IonChip,
    IonLabel
  ]
})
export class DetalleVentaComponent {

  @Input() venta: VentaFormulario | null = null;

  @Output() cerrar = new EventEmitter<void>();

  constructor() {
    addIcons({
      receiptOutline,
      personOutline,
      calendarOutline,
      businessOutline,
      cashOutline,
      cartOutline,
      closeOutline
    });
  }

  get subtotal(): number {
    return this.venta?.subtotalRegistrado ?? this.venta?.productos.reduce(
      (total, p) => total + p.cantidad * p.precio, 0
    ) ?? 0;
  }

  get iva(): number {
    return this.venta?.ivaRegistrado ?? this.subtotal * 0.15;
  }

  get total(): number {
    return this.venta?.totalRegistrado ?? this.subtotal + this.iva;
  }

  cerrarDetalle(): void {
    this.cerrar.emit();
  }
}

