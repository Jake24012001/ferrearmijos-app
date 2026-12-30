
import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  IonButton,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonToggle
} from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import {
  personOutline,
  mailOutline,
  lockClosedOutline,
  businessOutline,
  shieldCheckmarkOutline,
  closeOutline,
  saveOutline
} from 'ionicons/icons';

export interface UsuarioFormulario {
  id?: number;
  rolId?: number;
  sucursalId?: number | null;
  nombres: string;
  apellidos: string;
  correo: string;
  contrasena: string;
  rol: string;
  sucursal: string;
  estado: boolean;
}

@Component({
  selector: 'app-formulario-usuario',
  standalone: true,
  templateUrl: './formulario-usuario.component.html',
  styleUrls: ['./formulario-usuario.component.scss'],
  imports: [
    FormsModule,
    IonButton,
    IonIcon,
    IonInput,
    IonItem,
    IonLabel,
    IonSelect,
    IonSelectOption,
    IonToggle
  ]
})
export class FormularioUsuarioComponent {

  @Input() usuario: UsuarioFormulario | null = null;
  @Input() modoEdicion = false;
  @Input() sucursalesDisponibles: Array<{ id: number; nombre: string }> = [];

  @Output() guardar = new EventEmitter<UsuarioFormulario>();
  @Output() cancelar = new EventEmitter<void>();

  formulario: UsuarioFormulario = this.nuevoUsuario();

  constructor() {
    addIcons({
      personOutline,
      mailOutline,
      lockClosedOutline,
      businessOutline,
      shieldCheckmarkOutline,
      closeOutline,
      saveOutline
    });
  }

  ngOnChanges(): void {
    if (this.usuario) {
      this.formulario = { ...this.usuario, contrasena: '' };
    } else {
      this.formulario = this.nuevoUsuario();
    }
  }

  nuevoUsuario(): UsuarioFormulario {
    return {
      nombres: '',
      apellidos: '',
      correo: '',
      contrasena: '',
      rol: '',
      sucursal: '',
      estado: true
    };
  }

  get esAdministrador(): boolean {
    return this.formulario.rol === 'Administrador';
  }

  generarCorreo(): void {
    const limpiarTexto = (texto: string): string => {
      return texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '.')
        .replace(/[^a-z0-9.]/g, '');
    };

    const nombres = limpiarTexto(this.formulario.nombres);
    const apellidos = limpiarTexto(this.formulario.apellidos);

    if (!nombres || !apellidos) {
      this.formulario.correo = '';
      return;
    }

    const persona = `${nombres}.${apellidos}`;

    if (this.esAdministrador) {
      this.formulario.sucursal ||= this.sucursalesDisponibles[0]?.nombre ?? '';
      this.formulario.correo = `${persona}@ferrearmijos.com`;
      return;
    }

    if (!this.formulario.sucursal) {
      this.formulario.correo = '';
      return;
    }

    const sucursal = limpiarTexto(this.formulario.sucursal);

    this.formulario.correo =
      `${persona}.${sucursal}@ferrearmijos.com`;
  }

  enviarFormulario(): void {
    this.generarCorreo();

    if (
      !this.formulario.nombres.trim() ||
      !this.formulario.apellidos.trim() ||
      !this.formulario.correo.trim() ||
      !this.formulario.rol ||
      (!this.modoEdicion && !this.formulario.contrasena.trim()) ||
      !this.formulario.sucursal
    ) {
      return;
    }

    const datos = { ...this.formulario };

    datos.rolId = datos.rol === 'Administrador' ? 1 : datos.rol === 'Vendedor' ? 2 : 3;
    datos.sucursalId = this.sucursalesDisponibles.find((s) => s.nombre === datos.sucursal)?.id ?? null;

    this.guardar.emit(datos);
  }

  cancelarFormulario(): void {
    this.cancelar.emit();
  }
}
