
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
  peopleOutline,
  createOutline,
  eyeOutline,
  trashOutline
} from 'ionicons/icons';

import {
  UsuarioFormulario,
  FormularioUsuarioComponent
} from '../../Componentes/formulario-usuario/formulario-usuario.component';

import {
  DetalleUsuarioComponent
} from '../../Componentes/detalle-usuario/detalle-usuario.component';

import {
  TarjetaRolComponent
} from '../../Componentes/tarjeta-rol/tarjeta-rol.component';

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.page.html',
  styleUrls: ['./usuarios.page.scss'],
  standalone: true,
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
    FormularioUsuarioComponent,
    DetalleUsuarioComponent,
    TarjetaRolComponent
  ]
})
export class UsuariosPage implements OnInit {

  usuarios: UsuarioFormulario[] = [
    {
      nombres: 'Administrador',
      apellidos: 'General',
      correo: 'admin@ferrearmijos.com',
      contrasena: '',
      rol: 'Gerente principal',
      sucursal: 'Todas',
      estado: true
    },
    {
      nombres: 'Gerente',
      apellidos: 'Machala',
      correo: 'gerente.machala@ferrearmijos.com',
      contrasena: '',
      rol: 'Gerente de sucursal',
      sucursal: 'Machala',
      estado: true
    },
    {
      nombres: 'Gerente',
      apellidos: 'Pasaje',
      correo: 'gerente.pasaje@ferrearmijos.com',
      contrasena: '',
      rol: 'Gerente de sucursal',
      sucursal: 'Pasaje',
      estado: true
    },
    {
      nombres: 'Vendedor',
      apellidos: 'Demo',
      correo: 'vendedor@ferrearmijos.com',
      contrasena: '',
      rol: 'Vendedor',
      sucursal: 'Machala',
      estado: true
    },
    {
      nombres: 'Bodeguero',
      apellidos: 'Demo',
      correo: 'bodeguero@ferrearmijos.com',
      contrasena: '',
      rol: 'Bodeguero',
      sucursal: 'Pasaje',
      estado: false
    }
  ];

  usuarioSeleccionado: UsuarioFormulario | null = null;
  usuarioOriginal: UsuarioFormulario | null = null;

  mostrarFormulario = false;
  mostrarDetalle = false;

  busqueda = '';

  rolActual = 'Gerente principal';

  constructor() {
    addIcons({
      addOutline,
      peopleOutline,
      createOutline,
      eyeOutline,
      trashOutline
    });
  }

  ngOnInit(): void {}

  get usuariosFiltrados(): UsuarioFormulario[] {
    const texto = this.busqueda.toLowerCase().trim();

    return this.usuarios.filter(usuario => {
      const contenido =
        `${usuario.nombres} ${usuario.apellidos} ${usuario.correo} ${usuario.rol} ${usuario.sucursal}`
          .toLowerCase();

      return contenido.includes(texto);
    });
  }

  get cantidadPorRol() {
    return {
      principal: this.usuarios.filter(
        u => u.rol === 'Gerente principal'
      ).length,

      gerente: this.usuarios.filter(
        u => u.rol === 'Gerente de sucursal'
      ).length,

      vendedor: this.usuarios.filter(
        u => u.rol === 'Vendedor'
      ).length,

      bodeguero: this.usuarios.filter(
        u => u.rol === 'Bodeguero'
      ).length
    };
  }

  abrirFormulario(): void {
    this.usuarioSeleccionado = null;
    this.usuarioOriginal = null;
    this.mostrarFormulario = true;
  }

  editarUsuario(usuario: UsuarioFormulario): void {
    this.usuarioOriginal = usuario;
    this.usuarioSeleccionado = { ...usuario };
    this.mostrarFormulario = true;
  }

  verDetalle(usuario: UsuarioFormulario): void {
    this.usuarioSeleccionado = usuario;
    this.mostrarDetalle = true;
  }

  
guardarUsuario(usuario: UsuarioFormulario): void {

  // Normalizar el correo para comparar sin distinguir mayúsculas
  const correo = usuario.correo.trim().toLowerCase();

  // Comprobar si el correo ya pertenece a otro usuario
  const correoDuplicado = this.usuarios.some(u =>
    u.correo.trim().toLowerCase() === correo &&
    u !== this.usuarioOriginal
  );

  if (correoDuplicado) {
    alert('Este correo electrónico ya está registrado. Verifica los datos del usuario.');
    return;
  }

  if (this.usuarioOriginal) {

    const indice = this.usuarios.indexOf(this.usuarioOriginal);

    if (indice !== -1) {
      this.usuarios[indice] = {
        ...usuario,
        correo,
        contrasena: this.usuarioOriginal.contrasena
      };
    }

  } else {

    this.usuarios.push({
      ...usuario,
      correo
    });

  }

  this.cancelarFormulario();
}


  eliminarUsuario(usuario: UsuarioFormulario): void {

    const confirmar = confirm(
      `¿Deseas eliminar al usuario ${usuario.nombres} ${usuario.apellidos}?`
    );

    if (confirmar) {
      this.usuarios = this.usuarios.filter(u => u !== usuario);
    }
  }

  cancelarFormulario(): void {
    this.mostrarFormulario = false;
    this.usuarioSeleccionado = null;
    this.usuarioOriginal = null;
  }

  cerrarDetalle(): void {
    this.mostrarDetalle = false;
    this.usuarioSeleccionado = null;
  }

}
