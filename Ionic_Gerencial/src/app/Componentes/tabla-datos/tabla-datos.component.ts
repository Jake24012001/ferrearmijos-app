
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonIcon,
  IonButton
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  createOutline,
  trashOutline,
  eyeOutline,
  cubeOutline,
  alertCircleOutline
} from 'ionicons/icons';

export interface ColumnaTabla {
  clave: string;
  titulo: string;
}

export interface FilaTabla {
  [clave: string]: any;
}

@Component({
  selector: 'app-tabla-datos',
  standalone: true,
  templateUrl: './tabla-datos.component.html',
  styleUrls: ['./tabla-datos.component.scss'],
  imports: [
    CommonModule,
    IonIcon,
    IonButton
  ]
})
export class TablaDatosComponent {

  @Input() titulo = 'Listado de productos';

  @Input() columnas: ColumnaTabla[] = [
    { clave: 'codigo', titulo: 'Código' },
    { clave: 'nombre', titulo: 'Producto' },
    { clave: 'categoria', titulo: 'Categoría' },
    { clave: 'stock', titulo: 'Existencias' },
    { clave: 'precio', titulo: 'Precio' },
    { clave: 'estado', titulo: 'Estado' }
  ];

  @Input() datos: FilaTabla[] = [];

  @Input() mostrarAcciones = true;

  @Output() ver = new EventEmitter<FilaTabla>();

  @Output() editar = new EventEmitter<FilaTabla>();

  @Output() eliminar = new EventEmitter<FilaTabla>();

  constructor() {
    addIcons({
      createOutline,
      trashOutline,
      eyeOutline,
      cubeOutline,
      alertCircleOutline
    });
  }

  obtenerEstado(valor: any): string {
    return String(valor ?? '').toLowerCase();
  }

  esActivo(valor: any): boolean {
    return this.obtenerEstado(valor) === 'activo';
  }

  esInactivo(valor: any): boolean {
    return this.obtenerEstado(valor) === 'inactivo';
  }

  verRegistro(fila: FilaTabla): void {
    this.ver.emit(fila);
  }

  editarRegistro(fila: FilaTabla): void {
    this.editar.emit(fila);
  }

  eliminarRegistro(fila: FilaTabla): void {
    this.eliminar.emit(fila);
  }

}
