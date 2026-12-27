
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonButton,
  IonInput,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonToggle,
  IonIcon
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { businessOutline, saveOutline, closeOutline } from 'ionicons/icons';
import { FormsModule } from '@angular/forms';
export interface ProveedorFormulario {
  id?: number;
  nombre: string;
  ruc: string;
  contacto: string;
  correo: string;
  telefono: string;
  direccion: string;
  sucursales: string[];
  estado: boolean;
}

@Component({
  selector: 'app-formulario-proveedor',
  templateUrl: './formulario-proveedor.component.html',
  styleUrls: ['./formulario-proveedor.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonButton,
    IonInput,
    IonItem,
    IonLabel,
    IonSelect,
    IonSelectOption,
    IonToggle,
    IonIcon,
    FormsModule
  ]
})
export class FormularioProveedorComponent implements OnChanges {

  @Input() proveedor: ProveedorFormulario | null = null;

  @Output() guardar = new EventEmitter<ProveedorFormulario>();
  @Output() cancelar = new EventEmitter<void>();

  formulario: ProveedorFormulario = this.formularioVacio();

  constructor() {
    addIcons({ businessOutline, saveOutline, closeOutline });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['proveedor']) {
      this.formulario = this.proveedor
        ? { ...this.proveedor, sucursales: [...this.proveedor.sucursales] }
        : this.formularioVacio();
    }
  }

  formularioVacio(): ProveedorFormulario {
    return {
      nombre: '',
      ruc: '',
      contacto: '',
      correo: '',
      telefono: '',
      direccion: '',
      sucursales: [],
      estado: true
    };
  }

  guardarProveedor(): void {
    if (
      !this.formulario.nombre.trim() ||
      !this.formulario.ruc.trim() ||
      !this.formulario.contacto.trim() ||
      !this.formulario.correo.trim() ||
      !this.formulario.telefono.trim() ||
      this.formulario.sucursales.length === 0
    ) {
      return;
    }

    this.guardar.emit({ ...this.formulario });
  }

  cancelarFormulario(): void {
    this.cancelar.emit();
  }
}
