
import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  IonButton,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption
} from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import {
  cartOutline,
  personOutline,
  businessOutline,
  calendarOutline,
  cashOutline,
  addCircleOutline,
  trashOutline,
  saveOutline,
  closeOutline
} from 'ionicons/icons';

export interface ProductoVenta {
  nombre: string;
  cantidad: number;
  precio: number;
}

export interface VentaFormulario {
  numero: string;
  fecha: string;
  cliente: string;
  vendedor: string;
  sucursal: string;
  productos: ProductoVenta[];
  metodoPago: string;
  estado: string;
}

@Component({
  selector: 'app-formulario-venta',
  standalone: true,
  templateUrl: './formulario-venta.component.html',
  styleUrls: ['./formulario-venta.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonButton,
    IonIcon,
    IonInput,
    IonItem,
    IonLabel,
    IonSelect,
    IonSelectOption
  ]
})
export class FormularioVentaComponent {

  @Input() venta: VentaFormulario | null = null;

  @Output() guardar = new EventEmitter<VentaFormulario>();
  @Output() cancelar = new EventEmitter<void>();

  formulario: VentaFormulario = this.nuevaVenta();

  constructor() {
    addIcons({
      cartOutline,
      personOutline,
      businessOutline,
      calendarOutline,
      cashOutline,
      addCircleOutline,
      trashOutline,
      saveOutline,
      closeOutline
    });
  }

  ngOnChanges(): void {
    this.formulario = this.venta
      ? {
          ...this.venta,
          productos: this.venta.productos.map(p => ({ ...p }))
        }
      : this.nuevaVenta();
  }

  nuevaVenta(): VentaFormulario {
    return {
      numero: '',
      fecha: new Date().toISOString().slice(0, 10),
      cliente: '',
      vendedor: '',
      sucursal: '',
      productos: [
        { nombre: '', cantidad: 1, precio: 0 }
      ],
      metodoPago: '',
      estado: 'Completada'
    };
  }

  agregarProducto(): void {
    this.formulario.productos.push({
      nombre: '',
      cantidad: 1,
      precio: 0
    });
  }

  eliminarProducto(indice: number): void {
    if (this.formulario.productos.length > 1) {
      this.formulario.productos.splice(indice, 1);
    }
  }

  get subtotal(): number {
    return this.formulario.productos.reduce(
      (total, p) => total + (p.cantidad * p.precio), 0
    );
  }

  get iva(): number {
    return this.subtotal * 0.15;
  }

  get total(): number {
    return this.subtotal + this.iva;
  }

  enviarFormulario(): void {
    const productosValidos = this.formulario.productos.every(
      p => p.nombre.trim() && p.cantidad > 0 && p.precio >= 0
    );

    if (
      !this.formulario.numero.trim() ||
      !this.formulario.fecha ||
      !this.formulario.cliente.trim() ||
      !this.formulario.vendedor.trim() ||
      !this.formulario.sucursal ||
      !this.formulario.metodoPago ||
      !productosValidos
    ) {
      return;
    }

    this.guardar.emit({
      ...this.formulario,
      productos: this.formulario.productos.map(p => ({ ...p }))
    });
  }

  cancelarFormulario(): void {
    this.cancelar.emit();
  }
}
