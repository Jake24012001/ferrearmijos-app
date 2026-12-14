
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonIcon,
  IonBadge
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  cubeOutline,
  cartOutline,
  personAddOutline,
  createOutline,
  timeOutline,
  pulseOutline,
  checkmarkCircleOutline
} from 'ionicons/icons';

interface Actividad {
  titulo: string;
  detalle: string;
  fecha: string;
  icono: string;
  color: string;
  tipo: string;
}

@Component({
  selector: 'app-actividad-reciente',
  templateUrl: './actividad-reciente.component.html',
  styleUrls: ['./actividad-reciente.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonIcon,
    IonBadge
  ]
})
export class ActividadRecienteComponent {

  actividades: Actividad[] = [
    {
      titulo: 'Nuevo producto registrado',
      detalle: 'Taladro eléctrico',
      fecha: 'Hoy, 10:30',
      icono: 'cube-outline',
      color: 'verde',
      tipo: 'Inventario'
    },
    {
      titulo: 'Nueva venta realizada',
      detalle: 'Venta registrada en sucursal Matriz',
      fecha: 'Hoy, 09:45',
      icono: 'cart-outline',
      color: 'naranja',
      tipo: 'Ventas'
    },
    {
      titulo: 'Nuevo usuario registrado',
      detalle: 'Usuario vendedor',
      fecha: 'Ayer, 16:20',
      icono: 'person-add-outline',
      color: 'azul',
      tipo: 'Usuarios'
    },
    {
      titulo: 'Producto actualizado',
      detalle: 'Actualización de información',
      fecha: 'Ayer, 14:10',
      icono: 'create-outline',
      color: 'morado',
      tipo: 'Actualización'
    }
  ];

  constructor() {
    addIcons({
      cubeOutline,
      cartOutline,
      personAddOutline,
      createOutline,
      timeOutline,
      pulseOutline,
      checkmarkCircleOutline
    });
  }

}
