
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
import {
  personAddOutline,
  saveOutline,
  closeOutline
} from 'ionicons/icons';

export interface ClienteFormulario {
  id?: number;
  nombres: string;
  apellidos: string;
  tipoIdentificacion: string;
  identificacion: string;
  telefono: string;
  correo: string;
  direccion: string;
  estado: boolean;
}

@Component({
  selector: 'app-formulario-cliente',
  templateUrl: './formulario-cliente.component.html',
  styleUrls: ['./formulario-cliente.component.scss'],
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
export class FormularioClienteComponent implements OnChanges {

  @Input() cliente: ClienteFormulario | null = null;

  @Output() guardar = new EventEmitter<ClienteFormulario>();
  @Output() cancelar = new EventEmitter<void>();

  formulario: ClienteFormulario = this.formularioVacio();

  constructor() {
    addIcons({
      personAddOutline,
      saveOutline,
      closeOutline
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['cliente']) {
      this.formulario = this.cliente
        ? { ...this.cliente }
        : this.formularioVacio();
    }
  }

  formularioVacio(): ClienteFormulario {
    return {
      nombres: '',
      apellidos: '',
      tipoIdentificacion: 'Cédula',
      identificacion: '',
      telefono: '',
      correo: '',
      direccion: '',
      estado: true
    };
  }

  guardarCliente(): void {
    if (
      !this.formulario.nombres.trim() ||
      !this.formulario.apellidos.trim() ||
      !this.formulario.identificacion.trim() ||
      !this.formulario.telefono.trim()
    ) {
      return;
    }

    this.guardar.emit({ ...this.formulario });
  }

  cancelarFormulario(): void {
    this.cancelar.emit();
  }
}
