import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { arrowForwardOutline, lockClosedOutline, mailOutline } from 'ionicons/icons';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../../../Servicios/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: true,
  imports: [FormsModule, IonIcon],
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);

  correo = '';
  contrasena = '';
  cargando = false;
  error = '';

  constructor() {
    addIcons({ arrowForwardOutline, lockClosedOutline, mailOutline });
  }

  async iniciarSesion(): Promise<void> {
    if (this.cargando) return;

    this.cargando = true;
    this.error = '';
    this.cdr.markForCheck();

    try {
      await firstValueFrom(
        this.auth.iniciarSesion(this.correo.trim().toLowerCase(), this.contrasena),
      );
      await this.router.navigateByUrl('/home');
    } catch (error: unknown) {
      if (error instanceof HttpErrorResponse) {
        this.error = error.error?.error || 'No se pudo conectar con el servidor.';
      } else if (error instanceof Error) {
        this.error = error.message;
      } else {
        this.error = 'Ocurrió un error al iniciar sesión.';
      }
    } finally {
      this.cargando = false;
      this.cdr.markForCheck();
    }
  }
}
