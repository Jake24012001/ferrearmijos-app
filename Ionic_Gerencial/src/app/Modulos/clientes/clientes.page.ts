
import { Component } from '@angular/core';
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
  peopleOutline,
  personOutline,
  checkmarkCircleOutline,
  closeCircleOutline
} from 'ionicons/icons';

import {
  FormularioClienteComponent,
  ClienteFormulario
} from '../../Componentes/formulario-cliente/formulario-cliente.component';

import {
  DetalleClienteComponent
} from '../../Componentes/detalle-cliente/detalle-cliente.component';

@Component({
  selector: 'app-clientes',
  templateUrl: './clientes.page.html',
  styleUrls: ['./clientes.page.scss'],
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
    FormularioClienteComponent,
    DetalleClienteComponent
  ]
})
export class ClientesPage {

  busqueda: string = '';

  mostrarFormulario: boolean = false;
  mostrarDetalle: boolean = false;

  clienteSeleccionado: ClienteFormulario | null = null;

  clientes: ClienteFormulario[] = [
    {
      id: 1,
      nombres: 'Carlos',
      apellidos: 'Mendoza',
      tipoIdentificacion: 'Cédula',
      identificacion: '0701234567',
      telefono: '0991234567',
      correo: 'carlos@gmail.com',
      direccion: 'Machala, El Oro',
      estado: true
    },
    {
      id: 2,
      nombres: 'María',
      apellidos: 'Torres',
      tipoIdentificacion: 'Cédula',
      identificacion: '0709876543',
      telefono: '0987654321',
      correo: 'maria@gmail.com',
      direccion: 'Pasaje, El Oro',
      estado: true
    },
    {
      id: 3,
      nombres: 'Luis',
      apellidos: 'Sánchez',
      tipoIdentificacion: 'RUC',
      identificacion: '0701234567001',
      telefono: '0971234567',
      correo: 'luis@gmail.com',
      direccion: 'Santa Rosa, El Oro',
      estado: false
    }
  ];

  constructor() {
    addIcons({
      addOutline,
      eyeOutline,
      createOutline,
      trashOutline,
      peopleOutline,
      personOutline,
      checkmarkCircleOutline,
      closeCircleOutline
    });
  }

  get clientesFiltrados(): ClienteFormulario[] {
    const texto = this.busqueda.toLowerCase().trim();

    if (!texto) {
      return this.clientes;
    }

    return this.clientes.filter(cliente =>
      `${cliente.nombres} ${cliente.apellidos} ${cliente.identificacion} ${cliente.correo} ${cliente.telefono}`
        .toLowerCase()
        .includes(texto)
    );
  }

  get totalClientes(): number {
    return this.clientes.length;
  }

  get clientesActivos(): number {
    return this.clientes.filter(cliente => cliente.estado).length;
  }

  get clientesInactivos(): number {
    return this.clientes.filter(cliente => !cliente.estado).length;
  }

  abrirFormulario(): void {
    this.clienteSeleccionado = null;
    this.mostrarFormulario = true;
    this.mostrarDetalle = false;
  }

  editarCliente(cliente: ClienteFormulario): void {
    this.clienteSeleccionado = { ...cliente };
    this.mostrarFormulario = true;
    this.mostrarDetalle = false;
  }

  verDetalle(cliente: ClienteFormulario): void {
    this.clienteSeleccionado = cliente;
    this.mostrarDetalle = true;
    this.mostrarFormulario = false;
  }

  guardarCliente(cliente: ClienteFormulario): void {
    if (this.clienteSeleccionado?.id) {
      const indice = this.clientes.findIndex(
        item => item.id === this.clienteSeleccionado?.id
      );

      if (indice !== -1) {
        this.clientes[indice] = {
          ...cliente,
          id: this.clienteSeleccionado.id
        };
      }
    } else {
      const nuevoId = this.clientes.length > 0
        ? Math.max(...this.clientes.map(item => item.id || 0)) + 1
        : 1;

      this.clientes.unshift({
        ...cliente,
        id: nuevoId
      });
    }

    this.cancelarFormulario();
  }

  eliminarCliente(cliente: ClienteFormulario): void {
    const confirmar = window.confirm(
      `¿Deseas eliminar al cliente ${cliente.nombres} ${cliente.apellidos}?`
    );

    if (confirmar) {
      this.clientes = this.clientes.filter(
        item => item.id !== cliente.id
      );
    }
  }

  cambiarEstado(cliente: ClienteFormulario): void {
    cliente.estado = !cliente.estado;
  }

  cancelarFormulario(): void {
    this.mostrarFormulario = false;
    this.clienteSeleccionado = null;
  }

  cerrarDetalle(): void {
    this.mostrarDetalle = false;
    this.clienteSeleccionado = null;
  }
}
