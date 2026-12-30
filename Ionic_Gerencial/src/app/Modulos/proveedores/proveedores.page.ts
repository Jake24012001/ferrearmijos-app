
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
  peopleOutline,
  checkmarkCircleOutline,
  closeCircleOutline
} from 'ionicons/icons';

import {
  FormularioProveedorComponent,
  ProveedorFormulario
} from '../../Componentes/formulario-proveedor/formulario-proveedor.component';

import {
  DetalleProveedorComponent
} from '../../Componentes/detalle-proveedor/detalle-proveedor.component';

@Component({
  selector: 'app-proveedores',
  standalone: true,
  templateUrl: './proveedores.page.html',
  styleUrls: ['./proveedores.page.scss'],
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
    FormularioProveedorComponent,
    DetalleProveedorComponent
  ]
})
export class ProveedoresPage implements OnInit {

  busqueda = '';

  mostrarFormulario = false;
  mostrarDetalle = false;

  proveedorSeleccionado: ProveedorFormulario | null = null;
  proveedorOriginal: ProveedorFormulario | null = null;

  proveedores: ProveedorFormulario[] = [
    {
      id: 1,
      nombre: 'Distribuidora El Constructor',
      ruc: '0791234567001',
      contacto: 'Carlos Mendoza',
      correo: 'ventas@constructor.com',
      telefono: '0991234567',
      direccion: 'Machala, El Oro',
      sucursales: ['Machala', 'Pasaje'],
      estado: true
    },
    {
      id: 2,
      nombre: 'Materiales del Sur',
      ruc: '0792345678001',
      contacto: 'María Torres',
      correo: 'contacto@materialessur.com',
      telefono: '0987654321',
      direccion: 'Pasaje, El Oro',
      sucursales: ['Pasaje'],
      estado: true
    },
    {
      id: 3,
      nombre: 'Ferretería Industrial',
      ruc: '0793456789001',
      contacto: 'Pedro Sánchez',
      correo: 'proveedores@industrial.com',
      telefono: '0976543210',
      direccion: 'Machala, El Oro',
      sucursales: ['Machala'],
      estado: false
    }
  ];

  constructor() {
    addIcons({
      addOutline,
      eyeOutline,
      createOutline,
      trashOutline,
      businessOutline,
      peopleOutline,
      checkmarkCircleOutline,
      closeCircleOutline
    });
  }

  ngOnInit(): void {}

  get proveedoresFiltrados(): ProveedorFormulario[] {
    const texto = this.busqueda.toLowerCase().trim();

    return this.proveedores.filter(proveedor =>
      proveedor.nombre.toLowerCase().includes(texto) ||
      proveedor.ruc.toLowerCase().includes(texto) ||
      proveedor.contacto.toLowerCase().includes(texto) ||
      proveedor.correo.toLowerCase().includes(texto) ||
      proveedor.sucursales.some(sucursal =>
        sucursal.toLowerCase().includes(texto)
      )
    );
  }

  get totalProveedores(): number {
    return this.proveedores.length;
  }

  get proveedoresActivos(): number {
    return this.proveedores.filter(
      proveedor => proveedor.estado
    ).length;
  }

  get proveedoresInactivos(): number {
    return this.proveedores.filter(
      proveedor => !proveedor.estado
    ).length;
  }

  get proveedoresMachala(): number {
    return this.proveedores.filter(
      proveedor => proveedor.sucursales.includes('Machala')
    ).length;
  }

  get proveedoresPasaje(): number {
    return this.proveedores.filter(
      proveedor => proveedor.sucursales.includes('Pasaje')
    ).length;
  }

  abrirFormulario(): void {
    this.proveedorSeleccionado = null;
    this.proveedorOriginal = null;
    this.mostrarDetalle = false;
    this.mostrarFormulario = true;
  }

  editarProveedor(proveedor: ProveedorFormulario): void {
    this.proveedorOriginal = proveedor;

    this.proveedorSeleccionado = {
      ...proveedor,
      sucursales: [...proveedor.sucursales]
    };

    this.mostrarDetalle = false;
    this.mostrarFormulario = true;
  }

  verDetalle(proveedor: ProveedorFormulario): void {
    this.proveedorSeleccionado = proveedor;
    this.mostrarFormulario = false;
    this.mostrarDetalle = true;
  }

  guardarProveedor(proveedor: ProveedorFormulario): void {
    if (this.proveedorOriginal) {
      const indice = this.proveedores.indexOf(
        this.proveedorOriginal
      );

      if (indice !== -1) {
        this.proveedores[indice] = {
          ...proveedor,
          id: this.proveedorOriginal.id,
          sucursales: [...proveedor.sucursales]
        };
      }

    } else {

      const nuevoProveedor: ProveedorFormulario = {
        ...proveedor,
        id: Date.now(),
        sucursales: [...proveedor.sucursales]
      };

      this.proveedores.unshift(nuevoProveedor);
    }

    this.cancelarFormulario();
  }

  eliminarProveedor(proveedor: ProveedorFormulario): void {
    const confirmar = window.confirm(
      `¿Deseas eliminar al proveedor ${proveedor.nombre}?`
    );

    if (!confirmar) {
      return;
    }

    this.proveedores = this.proveedores.filter(
      p => p !== proveedor
    );
  }

  cambiarEstado(proveedor: ProveedorFormulario): void {
    proveedor.estado = !proveedor.estado;
  }

  cancelarFormulario(): void {
    this.mostrarFormulario = false;
    this.proveedorSeleccionado = null;
    this.proveedorOriginal = null;
  }

  cerrarDetalle(): void {
    this.mostrarDetalle = false;
    this.proveedorSeleccionado = null;
  }

}
