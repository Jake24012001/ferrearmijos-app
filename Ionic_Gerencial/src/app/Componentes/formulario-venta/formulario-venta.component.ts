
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
  productoId: number;
  nombre: string;
  cantidad: number;
  precio: number;
  stock?: number;
}

export interface VentaFormulario {
  id?: number;
  totalRegistrado?: number;
  subtotalRegistrado?: number;
  ivaRegistrado?: number;
  clienteId?: number;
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

  @Input() productosDisponibles: ProductoVenta[] = [];
  @Input() clientesDisponibles: Array<{ id: number; nombre: string }> = [];
  @Input() vendedorActual = '';
  @Input() sucursalActual = '';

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
      clienteId: 1,
      numero: '',
      fecha: new Date().toISOString().slice(0, 10),
      cliente: '',
      vendedor: '',
      sucursal: '',
      productos: [{ productoId: 0, nombre: '', cantidad: 1, precio: 0 }],
      metodoPago: '',
      estado: 'Completada'
    };
  }

  agregarProducto(): void {
    this.formulario.productos.push({
      productoId: 0,
      nombre: '',
      cantidad: 1,
      precio: 0
    });
  }

  seleccionarProducto(linea: ProductoVenta, productoId: number): void {
    const disponible = this.productosDisponibles.find((p) => p.productoId === Number(productoId));
    linea.productoId = disponible?.productoId ?? 0;
    linea.nombre = disponible?.nombre ?? '';
    linea.precio = disponible?.precio ?? 0;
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
      p => p.productoId > 0 && Number.isInteger(Number(p.cantidad)) && p.cantidad > 0
    );

    if (
      !this.formulario.clienteId ||
      !this.formulario.metodoPago ||
      !productosValidos
    ) {
      return;
    }

    this.guardar.emit({
      ...this.formulario,
      vendedor: this.vendedorActual,
      sucursal: this.sucursalActual,
      cliente: this.clientesDisponibles.find((c) => c.id === this.formulario.clienteId)?.nombre ?? '',
      productos: this.formulario.productos.map(p => ({ ...p }))
    });
  }

  cancelarFormulario(): void {
    this.cancelar.emit();
  }
}
