
import { Component } from '@angular/core';

import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonButton,
  IonIcon,
  IonMenuButton
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  notificationsOutline,
  personCircleOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonButtons,
    IonButton,
    IonIcon,
    IonMenuButton
  ]
})
export class HeaderComponent {

  constructor() {
    addIcons({
      notificationsOutline,
      personCircleOutline
    });
  }

}
