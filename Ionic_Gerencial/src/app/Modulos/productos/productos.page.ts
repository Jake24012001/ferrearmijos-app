
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonIcon
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import { cubeOutline } from 'ionicons/icons';

import { BuscadorComponent } from '../../Componentes/buscador/buscador.component';

@Component({
  selector: 'app-productos',
  templateUrl: './productos.page.html',
  styleUrls: ['./productos.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonIcon,
    BuscadorComponent
  ]
})
export class ProductosPage implements OnInit {

  terminoBusqueda: string = '';

  constructor() {
    addIcons({
      cubeOutline
    });
  }

  ngOnInit(): void {}

  buscarProductos(texto: string): void {
    this.terminoBusqueda = texto;

    console.log('Texto ingresado:', texto);
  }

}
