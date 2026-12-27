import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { IonIcon, IonBadge } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  shieldCheckmarkOutline,
  businessOutline,
  cartOutline,
  cubeOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-tarjeta-rol',
  standalone: true,
  templateUrl: './tarjeta-rol.component.html',
  styleUrls: ['./tarjeta-rol.component.scss'],
  imports: [IonIcon, IonBadge, CommonModule]
})
export class TarjetaRolComponent {

  @Input() rol = 'Vendedor';
  @Input() cantidad = 0;
  @Input() descripcion = '';

  constructor() {
    addIcons({
      shieldCheckmarkOutline,
      businessOutline,
      cartOutline,
      cubeOutline
    });
  }

  get icono(): string {
    switch (this.rol) {
      case 'Gerente principal':
        return 'shield-checkmark-outline';
      case 'Gerente de sucursal':
        return 'business-outline';
      case 'Vendedor':
        return 'cart-outline';
      case 'Bodeguero':
        return 'cube-outline';
      default:
        return 'shield-checkmark-outline';
    }
  }

  get claseColor(): string {
    switch (this.rol) {
      case 'Gerente principal':
        return 'principal';
      case 'Gerente de sucursal':
        return 'gerente';
      case 'Vendedor':
        return 'vendedor';
      case 'Bodeguero':
        return 'bodeguero';
      default:
        return 'principal';
    }
  }
}
