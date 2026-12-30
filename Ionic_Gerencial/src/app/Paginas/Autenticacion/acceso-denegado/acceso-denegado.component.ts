import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonContent, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { lockClosedOutline } from 'ionicons/icons';

@Component({
  selector: 'app-acceso-denegado',
  templateUrl: './acceso-denegado.component.html',
  styleUrls: ['./acceso-denegado.component.scss'],
  standalone: true,
  imports: [RouterLink, IonButton, IonContent, IonIcon],
})
export class AccesoDenegadoComponent {
  constructor() { addIcons({ lockClosedOutline }); }
}
