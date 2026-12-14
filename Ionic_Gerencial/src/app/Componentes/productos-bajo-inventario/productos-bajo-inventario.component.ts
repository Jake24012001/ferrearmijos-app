
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonList,
  IonItem,
  IonLabel,
  IonIcon,
  IonBadge,
  IonModal
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  cubeOutline,
  alertCircleOutline,
  closeOutline,
  checkmarkCircleOutline
} from 'ionicons/icons';

interface Producto {
  nombre: string;
  categoria: string;
  stock: number;
  minimo: number;
  codigo: string;
  descripcion: string;
  recomendacion: string;
  imagen: string;
}

@Component({
  selector: 'app-productos-bajo-inventario',
  templateUrl: './productos-bajo-inventario.component.html',
  styleUrls: ['./productos-bajo-inventario.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel,
    IonIcon,
    IonBadge,
    IonModal
  ]
})
export class ProductosBajoInventarioComponent {

  productos: Producto[] = [

    {
      nombre: 'Taladro eléctrico',
      categoria: 'Herramientas eléctricas',
      stock: 3,
      minimo: 10,
      codigo: 'HER-001',
      descripcion: 'Herramienta eléctrica utilizada para realizar perforaciones en diferentes materiales. Es un producto de uso frecuente en trabajos de construcción y mantenimiento.',
      recomendacion: 'Se recomienda revisar la disponibilidad con el proveedor y gestionar una reposición.',
      imagen: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=900'
    },

    {
      nombre: 'Cable eléctrico',
      categoria: 'Material eléctrico',
      stock: 5,
      minimo: 15,
      codigo: 'ELE-002',
      descripcion: 'Material utilizado para instalaciones eléctricas y conexiones de diferentes equipos. Mantener disponibilidad permite atender las necesidades de los clientes.',
      recomendacion: 'Se recomienda solicitar nuevas unidades para recuperar el nivel mínimo de inventario.',
      imagen: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900'
    },

    {
      nombre: 'Pintura blanca',
      categoria: 'Pinturas',
      stock: 2,
      minimo: 8,
      codigo: 'PIN-003',
      descripcion: 'Producto utilizado para trabajos de acabado y decoración en superficies interiores y exteriores.',
      recomendacion: 'Es conveniente programar una reposición para evitar el agotamiento del producto.',
      imagen: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=900'
    },

    {
      nombre: 'Martillo',
      categoria: 'Herramientas manuales',
      stock: 4,
      minimo: 10,
      codigo: 'HER-004',
      descripcion: 'Herramienta manual utilizada en trabajos de construcción, reparación y mantenimiento.',
      recomendacion: 'Se recomienda reabastecer el producto hasta alcanzar el mínimo establecido.',
      imagen: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=900'
    }

  ];

  productoSeleccionado: Producto | null = null;

  constructor() {
    addIcons({
      cubeOutline,
      alertCircleOutline,
      closeOutline,
      checkmarkCircleOutline
    });
  }

  abrirDetalle(producto: Producto): void {
    this.productoSeleccionado = producto;
  }

  cerrarDetalle(): void {
    this.productoSeleccionado = null;
  }

  obtenerEstado(stock: number): string {
    return stock === 0 ? 'Agotado' : 'Stock bajo';
  }

  obtenerColor(stock: number): string {
    return stock === 0 ? 'danger' : 'warning';
  }

  obtenerFaltantes(stock: number, minimo: number): number {
    return Math.max(0, minimo - stock);
  }

}
