import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular';
import { HeaderComponent } from '../Componentes/header/header.component';
import { MenuLateralComponent } from '../Componentes/menu-lateral/menu-lateral.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
 imports: [
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  HeaderComponent,
  MenuLateralComponent
],
})
export class HomePage {
  constructor() {}
}
