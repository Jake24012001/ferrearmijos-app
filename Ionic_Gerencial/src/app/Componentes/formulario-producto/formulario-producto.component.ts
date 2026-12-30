import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonIcon
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import { checkmarkOutline, closeOutline } from 'ionicons/icons';

export interface ProductoFormulario {
  id?: number;
  categoriaId?: number;
  codigo: string;
  nombre: string;
  categoria: string;
  descripcion: string;
  precio: number | null;
  stock: number | null;
  estado: string;
}

@Component({
  selector: 'app-formulario-producto',
  standalone: true,
  templateUrl: './formulario-producto.component.html',
  styleUrls: ['./formulario-producto.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonItem,
    IonLabel,
    IonInput,
    IonTextarea,
    IonSelect,
    IonSelectOption,
    IonButton,
    IonIcon
  ]
})
export class FormularioProductoComponent implements OnChanges {

  @Input() producto: ProductoFormulario | null = null;

  @Output() guardar = new EventEmitter<ProductoFormulario>();
  @Output() cancelar = new EventEmitter<void>();

  @Input() categorias: { id: number; nombre: string }[] = [];

  formulario: ProductoFormulario = this.formularioVacio();

  constructor() {
    addIcons({
      checkmarkOutline,
      closeOutline
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['producto']) {
      this.formulario = this.producto
        ? { ...this.producto }
        : this.formularioVacio();
    }
  }

  formularioVacio(): ProductoFormulario {
    return {
      codigo: '',
      nombre: '',
      categoria: '',
      descripcion: '',
      precio: null,
      stock: null,
      estado: 'Activo'
    };
  }

  guardarProducto(): void {
    if (
      !this.formulario.codigo.trim() ||
      !this.formulario.nombre.trim() ||
      !this.formulario.categoria ||
      this.formulario.precio === null ||
      this.formulario.precio <= 0 ||
      this.formulario.stock === null ||
      this.formulario.stock < 0
    ) {
      return;
    }

    this.guardar.emit({ ...this.formulario });
  }

  cancelarFormulario(): void {
    this.cancelar.emit();
  }
}
