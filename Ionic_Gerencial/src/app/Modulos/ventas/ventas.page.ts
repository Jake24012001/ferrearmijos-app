
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonIcon,
  IonSearchbar,
  IonBadge
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  addOutline,
  eyeOutline,
  createOutline,
  trashOutline,
  cartOutline,
  cashOutline,
  checkmarkCircleOutline,
  timeOutline
} from 'ionicons/icons';

import {
  FormularioVentaComponent,
  VentaFormulario
} from '../../Componentes/formulario-venta/formulario-venta.component';

import {
  DetalleVentaComponent
} from '../../Componentes/detalle-venta/detalle-venta.component';

import {
  ResumenVentaComponent
} from '../../Componentes/resumen-venta/resumen-venta.component';

@Component({
  selector: 'app-ventas',
  standalone: true,
  templateUrl: './ventas.page.html',
  styleUrls: ['./ventas.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonIcon,
    IonSearchbar,
    IonBadge,
    FormularioVentaComponent,
    DetalleVentaComponent,
    ResumenVentaComponent
  ]
})
export class VentasPage implements OnInit {

  busqueda = '';

  mostrarFormulario = false;
  mostrarDetalle = false;

  ventaSeleccionada: VentaFormulario | null = null;
  ventaOriginal: VentaFormulario | null = null;

  ventas: VentaFormulario[] = [
    {
      numero: 'VTA-001',
      fecha: '2026-12-20',
      cliente: 'Carlos Mendoza',
      vendedor: 'Juan Pérez',
      sucursal: 'Machala',
      productos: [
        { nombre: 'Taladro eléctrico', cantidad: 1, precio: 85 },
        { nombre: 'Caja de tornillos', cantidad: 2, precio: 5 }
      ],
      metodoPago: 'Efectivo',
      estado: 'Completada'
    },
    {
      numero: 'VTA-002',
      fecha: '2026-12-21',
      cliente: 'María Torres',
      vendedor: 'Pedro Gómez',
      sucursal: 'Pasaje',
      productos: [
        { nombre: 'Pintura blanca', cantidad: 2, precio: 25 }
      ],
      metodoPago: 'Transferencia',
      estado: 'Completada'
    },
    {
      numero: 'VTA-003',
      fecha: '2026-12-22',
      cliente: 'Luis Sánchez',
      vendedor: 'Ana López',
      sucursal: 'Machala',
      productos: [
        { nombre: 'Cemento', cantidad: 5, precio: 8 }
      ],
      metodoPago: 'Tarjeta',
      estado: 'Pendiente'
    }
  ];

  constructor() {
    addIcons({
      addOutline,
      eyeOutline,
      createOutline,
      trashOutline,
      cartOutline,
      cashOutline,
      checkmarkCircleOutline,
      timeOutline
    });
  }

  ngOnInit(): void {}

  get ventasFiltradas(): VentaFormulario[] {
    const texto = this.busqueda.toLowerCase().trim();

    return this.ventas.filter(venta =>
      venta.numero.toLowerCase().includes(texto) ||
      venta.cliente.toLowerCase().includes(texto) ||
      venta.vendedor.toLowerCase().includes(texto) ||
      venta.sucursal.toLowerCase().includes(texto)
    );
  }

  get totalVentas(): number {
    return this.ventas.length;
  }

  get ventasCompletadas(): number {
    return this.ventas.filter(
      venta => venta.estado === 'Completada'
    ).length;
  }

  get ventasPendientes(): number {
    return this.ventas.filter(
      venta => venta.estado === 'Pendiente'
    ).length;
  }

  get ingresosTotales(): number {
    return this.ventas
      .filter(venta => venta.estado === 'Completada')
      .reduce((total, venta) => total + this.calcularTotal(venta), 0);
  }

  calcularSubtotal(venta: VentaFormulario): number {
    return venta.productos.reduce(
      (total, producto) =>
        total + producto.cantidad * producto.precio,
      0
    );
  }

  calcularTotal(venta: VentaFormulario): number {
    const subtotal = this.calcularSubtotal(venta);
    return subtotal * 1.15;
  }

  abrirFormulario(): void {
    this.ventaSeleccionada = null;
    this.ventaOriginal = null;
    this.mostrarDetalle = false;
    this.mostrarFormulario = true;
  }

  editarVenta(venta: VentaFormulario): void {
    this.ventaOriginal = venta;
    this.ventaSeleccionada = {
      ...venta,
      productos: venta.productos.map(p => ({ ...p }))
    };

    this.mostrarDetalle = false;
    this.mostrarFormulario = true;
  }

  verDetalle(venta: VentaFormulario): void {
    this.ventaSeleccionada = venta;
    this.mostrarFormulario = false;
    this.mostrarDetalle = true;
  }

  guardarVenta(venta: VentaFormulario): void {
    if (this.ventaOriginal) {
      const indice = this.ventas.indexOf(this.ventaOriginal);

      if (indice !== -1) {
        this.ventas[indice] = {
          ...venta,
          productos: venta.productos.map(p => ({ ...p }))
        };
      }
    } else {
      this.ventas.unshift({
        ...venta,
        productos: venta.productos.map(p => ({ ...p }))
      });
    }

    this.cancelarFormulario();
  }

  eliminarVenta(venta: VentaFormulario): void {
    const confirmar = window.confirm(
      `¿Deseas eliminar la venta ${venta.numero}?`
    );

    if (!confirmar) {
      return;
    }

    this.ventas = this.ventas.filter(v => v !== venta);
  }

  cancelarFormulario(): void {
    this.mostrarFormulario = false;
    this.ventaSeleccionada = null;
    this.ventaOriginal = null;
  }

  cerrarDetalle(): void {
    this.mostrarDetalle = false;
    this.ventaSeleccionada = null;
  }
}
