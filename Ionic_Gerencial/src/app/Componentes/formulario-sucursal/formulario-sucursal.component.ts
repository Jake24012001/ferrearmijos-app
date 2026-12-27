
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonIcon,
  IonToggle
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { businessOutline, saveOutline, closeOutline } from 'ionicons/icons';

export interface SucursalFormulario {
  id?: number;
  nombre: string;
  direccion: string;
  telefono: string;
  correo: string;
  gerente: string;
  estado: boolean;
}

@Component({
  selector: 'app-formulario-sucursal',
  templateUrl: './formulario-sucursal.component.html',
  styleUrls: ['./formulario-sucursal.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonButton,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonIcon,
    IonToggle
  ]
})
export class FormularioSucursalComponent implements OnChanges {

  @Input() sucursal: SucursalFormulario | null = null;

  @Output() guardar = new EventEmitter<SucursalFormulario>();
  @Output() cancelar = new EventEmitter<void>();

  formulario: SucursalFormulario = this.formularioVacio();

  constructor() {
    addIcons({ businessOutline, saveOutline, closeOutline });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['sucursal']) {
      this.formulario = this.sucursal
        ? { ...this.sucursal }
        : this.formularioVacio();
    }
  }

  formularioVacio(): SucursalFormulario {
    return {
      nombre: 'Machala',
      direccion: '',
      telefono: '',
      correo: '',
      gerente: '',
      estado: true
    };
  }

  guardarSucursal(): void {
    if (
      !this.formulario.nombre ||
      !this.formulario.direccion.trim() ||
      !this.formulario.telefono.trim() ||
      !this.formulario.gerente.trim()
    ) {
      return;
    }

    this.guardar.emit({ ...this.formulario });
  }

  cancelarFormulario(): void {
    this.cancelar.emit();
  }
}
