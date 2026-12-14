
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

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
  settingsOutline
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
      settingsOutline
    });
  }

}
