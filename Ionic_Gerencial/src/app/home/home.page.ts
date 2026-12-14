
import { Component } from '@angular/core';
import { IonContent } from '@ionic/angular';

import { HeaderComponent } from '../Componentes/header/header.component';
import { MenuLateralComponent } from '../Componentes/menu-lateral/menu-lateral.component';
import { TarjetaEstadisticaComponent } from '../Componentes/tarjeta-estadistica/tarjeta-estadistica.component';
import { ActividadRecienteComponent } from '../Componentes/actividad-reciente/actividad-reciente.component';
import { ProductosBajoInventarioComponent } from '../Componentes/productos-bajo-inventario/productos-bajo-inventario.component';
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    HeaderComponent,
    MenuLateralComponent,
    TarjetaEstadisticaComponent,
    ActividadRecienteComponent,
    ProductosBajoInventarioComponent
  ],
})
export class HomePage {
  constructor() {}
}
