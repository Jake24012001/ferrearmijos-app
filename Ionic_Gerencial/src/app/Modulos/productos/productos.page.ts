import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trashOutline } from 'ionicons/icons';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonIcon,
  IonButton
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import { cubeOutline, addOutline } from 'ionicons/icons';

import { BuscadorComponent } from '../../Componentes/buscador/buscador.component';
import { FiltrosComponent } from '../../Componentes/filtros/filtros.component';
import { DetalleProductoComponent } from '../../Componentes/detalle-producto/detalle-producto.component';
import {
  FormularioProductoComponent,
  ProductoFormulario
} from '../../Componentes/formulario-producto/formulario-producto.component';

import {
  TablaDatosComponent,
  FilaTabla
} from '../../Componentes/tabla-datos/tabla-datos.component';

@Component({
  selector: 'app-productos',
  standalone: true,
  templateUrl: './productos.page.html',
  styleUrls: ['./productos.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonIcon,
    BuscadorComponent,
    FiltrosComponent,
    TablaDatosComponent,
    FormularioProductoComponent,
    DetalleProductoComponent,
    IonButton,
    IonIcon
  ]
})
export class ProductosPage {

  terminoBusqueda: string = '';
  estadoSeleccionado: string = 'Todos';

  mostrarFormulario = false;
  productoEditar: ProductoFormulario | null = null;
 mostrarDetalle = false;
productoSeleccionado: FilaTabla | null = null;
  productosPrueba: FilaTabla[] = [
    {
      codigo: 'PR001',
      nombre: 'Taladro eléctrico',
      categoria: 'Herramientas',
      descripcion: 'Taladro eléctrico para trabajos de construcción.',
      stock: 15,
      precio: '$45.00',
      estado: 'Activo'
    },
    {
      codigo: 'PR002',
      nombre: 'Destornillador',
      categoria: 'Herramientas',
      descripcion: 'Destornillador manual.',
      stock: 8,
      precio: '$5.50',
      estado: 'Activo'
    },
    {
      codigo: 'PR003',
      nombre: 'Martillo',
      categoria: 'Construcción',
      descripcion: 'Martillo para trabajos generales.',
      stock: 0,
      precio: '$12.00',
      estado: 'Inactivo'
    },
    {
      codigo: 'PR004',
      nombre: 'Sierra eléctrica',
      categoria: 'Herramientas',
      descripcion: 'Sierra eléctrica para cortes.',
      stock: 12,
      precio: '$65.00',
      estado: 'Activo'
    },
    {
      codigo: 'PR005',
      nombre: 'Pintura blanca',
      categoria: 'Pinturas',
      descripcion: 'Pintura blanca para interiores.',
      stock: 20,
      precio: '$18.00',
      estado: 'Inactivo'
    }
  ];

  constructor() {
    addIcons({
      cubeOutline,
      addOutline
    });
  }

  buscarProductos(texto: string): void {
    this.terminoBusqueda = texto;
  }

  filtrarProductos(estado: string): void {
    this.estadoSeleccionado = estado;
  }

  get productosFiltrados(): FilaTabla[] {
    return this.productosPrueba.filter(producto => {

      const texto = this.terminoBusqueda.trim().toLowerCase();

      const coincideBusqueda =
        String(producto['nombre'] ?? '').toLowerCase().includes(texto) ||
        String(producto['codigo'] ?? '').toLowerCase().includes(texto);

      const coincideEstado =
        this.estadoSeleccionado === 'Todos' ||
        String(producto['estado'] ?? '').toLowerCase() ===
        this.estadoSeleccionado.toLowerCase();

      return coincideBusqueda && coincideEstado;
    });
  }
verProducto(producto: FilaTabla): void {
  this.productoSeleccionado = producto;
  this.mostrarDetalle = true;
}

cerrarDetalle(): void {
  this.mostrarDetalle = false;
  this.productoSeleccionado = null;
}

  nuevoProducto(): void {
    this.productoEditar = null;
    this.mostrarFormulario = true;
  }

  editarProducto(producto: FilaTabla): void {
    this.productoEditar = {
      codigo: String(producto['codigo'] ?? ''),
      nombre: String(producto['nombre'] ?? ''),
      categoria: String(producto['categoria'] ?? ''),
      descripcion: String(producto['descripcion'] ?? ''),
      precio: Number(
        String(producto['precio'] ?? 0).replace('$', '')
      ),
      stock: Number(producto['stock'] ?? 0),
      estado: String(producto['estado'] ?? 'Activo')
    };

    this.mostrarFormulario = true;
  }

  guardarProducto(producto: ProductoFormulario): void {

    const indice = this.productosPrueba.findIndex(
      p => p['codigo'] === this.productoEditar?.codigo
    );

    const nuevoRegistro: FilaTabla = {
      ...producto,
      precio: `$${Number(producto.precio).toFixed(2)}`
    };

    if (this.productoEditar && indice !== -1) {

      this.productosPrueba = this.productosPrueba.map((p, i) =>
        i === indice ? nuevoRegistro : p
      );

    } else {

      const existe = this.productosPrueba.some(
        p => p['codigo'] === producto.codigo
      );

      if (existe) {
        alert('Ya existe un producto con ese código.');
        return;
      }

      this.productosPrueba = [
        ...this.productosPrueba,
        nuevoRegistro
      ];
    }

    this.cancelarFormulario();
  }
mostrarConfirmacionEliminar = false;
productoEliminar: FilaTabla | null = null;
  eliminarProducto(producto: FilaTabla): void {
  this.productoEliminar = producto;
  this.mostrarConfirmacionEliminar = true;
}

cancelarEliminar(): void {
  this.mostrarConfirmacionEliminar = false;
  this.productoEliminar = null;
}

confirmarEliminar(): void {
  if (!this.productoEliminar) return;

  const codigo = this.productoEliminar['codigo'];

  this.productosPrueba = this.productosPrueba.filter(
    producto => producto['codigo'] !== codigo
  );

  this.cancelarEliminar();
}

  cancelarFormulario(): void {
    this.mostrarFormulario = false;
    this.productoEditar = null;
  }

}