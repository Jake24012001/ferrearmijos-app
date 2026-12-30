
import { Component, inject } from '@angular/core';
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
