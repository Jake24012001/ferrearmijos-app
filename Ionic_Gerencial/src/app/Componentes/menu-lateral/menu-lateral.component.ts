
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../Servicios/auth.service';

import {
  IonMenu,
  IonHeader,
  IonToolbar,
  IonContent,
  IonList,
  IonItem,
  IonIcon,
  IonLabel,
  IonMenuToggle
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  homeOutline,
  peopleOutline,
  cubeOutline,
  layersOutline,
  cartOutline,
  personOutline,
  businessOutline,
  barChartOutline,
  settingsOutline,
  logOutOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-menu-lateral',
  templateUrl: './menu-lateral.component.html',
  styleUrls: ['./menu-lateral.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    IonMenu,
    IonHeader,
    IonToolbar,
    IonContent,
    IonList,
    IonItem,
    IonIcon,
    IonLabel,
    IonMenuToggle
  ]
})
export class MenuLateralComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  readonly usuario = this.auth.obtenerUsuarioActual();
  readonly items = [
    { label: 'Inicio', path: '/home', icon: 'home-outline', roles: [1, 2, 3] },
    { label: 'Usuarios', path: '/usuarios', icon: 'people-outline', roles: [1] },
    { label: 'Productos', path: '/productos', icon: 'cube-outline', roles: [1, 3] },
    { label: 'Inventario', path: '/inventario', icon: 'layers-outline', roles: [1, 3] },
    { label: 'Ventas', path: '/ventas', icon: 'cart-outline', roles: [1, 2] },
    { label: 'Clientes', path: '/clientes', icon: 'person-outline', roles: [1, 2] },
    { label: 'Proveedores', path: '/proveedores', icon: 'business-outline', roles: [1, 3] },
    { label: 'Sucursales', path: '/sucursales', icon: 'business-outline', roles: [1] },
    { label: 'Reportes', path: '/reportes', icon: 'bar-chart-outline', roles: [1] },
  ];
  readonly itemsVisibles = this.items.filter((item) => this.usuario && item.roles.includes(this.usuario.rol_id));
  get nombreRol(): string {
    return this.usuario?.rol_id === 1 ? 'Administrador' : this.usuario?.rol_id === 2 ? 'Vendedor' : 'Bodeguero';
  }

  constructor() {
    addIcons({
      homeOutline,
      peopleOutline,
      cubeOutline,
      layersOutline,
      cartOutline,
      personOutline,
      businessOutline,
      barChartOutline,
      settingsOutline,
      logOutOutline,
    });
  }

  cerrarSesion(): void {
    this.auth.cerrarSesion();
    void this.router.navigateByUrl('/login');
  }

}
