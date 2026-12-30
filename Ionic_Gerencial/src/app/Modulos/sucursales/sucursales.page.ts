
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
  businessOutline,
  locationOutline,
  checkmarkCircleOutline,
  closeCircleOutline
} from 'ionicons/icons';

import {
  FormularioSucursalComponent,
  SucursalFormulario
} from '../../Componentes/formulario-sucursal/formulario-sucursal.component';

import { DetalleSucursalComponent } from '../../Componentes/detalle-sucursal/detalle-sucursal.component';

@Component({
  selector: 'app-sucursales',
  templateUrl: './sucursales.page.html',
  styleUrls: ['./sucursales.page.scss'],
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
    FormularioSucursalComponent,
    DetalleSucursalComponent
  ],
})
export class SucursalesPage implements OnInit {

  // VISIBILIDAD DE PANELES
  mostrarFormulario = false;
  mostrarDetalle = false;

  // BÚSQUEDA
  busqueda = '';

  // SUCURSAL SELECCIONADA
  sucursalSeleccionada: SucursalFormulario | null = null;

  // DATOS DE EJEMPLO
  sucursales: SucursalFormulario[] = [
    {
      id: 1,
      nombre: 'Machala',
      direccion: 'Av. 25 de Junio y Rocafuerte',
      telefono: '0991234567',
      correo: 'machala@ferrearmijos.com',
      gerente: 'Carlos Mendoza',
      estado: true
    },
    {
      id: 2,
      nombre: 'Pasaje',
      direccion: 'Av. Quito y Sucre',
      telefono: '0987654321',
      correo: 'pasaje@ferrearmijos.com',
      gerente: 'María Torres',
      estado: true
    }
  ];

  constructor() {
    addIcons({
      addOutline,
      eyeOutline,
      createOutline,
      trashOutline,
      businessOutline,
      locationOutline,
      checkmarkCircleOutline,
      closeCircleOutline
    });
  }

  ngOnInit() {}

  // SUCURSALES FILTRADAS
  get sucursalesFiltradas(): SucursalFormulario[] {

    const termino = this.busqueda.toLowerCase().trim();

    if (!termino) {
      return this.sucursales;
    }

    return this.sucursales.filter(sucursal =>
      sucursal.nombre.toLowerCase().includes(termino) ||
      sucursal.direccion.toLowerCase().includes(termino) ||
      sucursal.telefono.includes(termino) ||
      sucursal.correo.toLowerCase().includes(termino) ||
      sucursal.gerente.toLowerCase().includes(termino)
    );
  }

  // INDICADORES
  get totalSucursales(): number {
    return this.sucursales.length;
  }

  get sucursalesActivas(): number {
    return this.sucursales.filter(s => s.estado).length;
  }

  get sucursalesInactivas(): number {
    return this.sucursales.filter(s => !s.estado).length;
  }

  // ABRIR FORMULARIO NUEVO
  abrirFormulario(): void {
    this.sucursalSeleccionada = null;
    this.mostrarDetalle = false;
    this.mostrarFormulario = true;
  }

  // EDITAR SUCURSAL
  editarSucursal(sucursal: SucursalFormulario): void {
    this.sucursalSeleccionada = { ...sucursal };
    this.mostrarDetalle = false;
    this.mostrarFormulario = true;
  }

  // VER DETALLE
  verDetalle(sucursal: SucursalFormulario): void {
    this.sucursalSeleccionada = sucursal;
    this.mostrarFormulario = false;
    this.mostrarDetalle = true;
  }

  // GUARDAR SUCURSAL
  guardarSucursal(sucursal: SucursalFormulario): void {

    if (this.sucursalSeleccionada?.id) {

      const indice = this.sucursales.findIndex(
        s => s.id === this.sucursalSeleccionada?.id
      );

      if (indice !== -1) {
        this.sucursales[indice] = {
          ...sucursal,
          id: this.sucursalSeleccionada.id
        };
      }

    } else {

      const nuevaSucursal: SucursalFormulario = {
        ...sucursal,
        id: Math.max(0, ...this.sucursales.map(s => s.id ?? 0)) + 1
      };

      this.sucursales = [...this.sucursales, nuevaSucursal];
    }

    this.cancelarFormulario();
  }

  // ELIMINAR SUCURSAL
  eliminarSucursal(sucursal: SucursalFormulario): void {

    const confirmar = window.confirm(
      `¿Estás seguro de eliminar la sucursal ${sucursal.nombre}?`
    );

    if (!confirmar) {
      return;
    }

    this.sucursales = this.sucursales.filter(
      s => s.id !== sucursal.id
    );
  }

  // CAMBIAR ESTADO
  cambiarEstado(sucursal: SucursalFormulario): void {

    this.sucursales = this.sucursales.map(s =>
      s.id === sucursal.id
        ? { ...s, estado: !s.estado }
        : s
    );
  }

  // CERRAR FORMULARIO
  cancelarFormulario(): void {
    this.mostrarFormulario = false;
    this.sucursalSeleccionada = null;
  }

  // CERRAR DETALLE
  cerrarDetalle(): void {
    this.mostrarDetalle = false;
    this.sucursalSeleccionada = null;
  }
}
