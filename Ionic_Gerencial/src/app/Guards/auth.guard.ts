import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../Servicios/auth.service';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.tieneSesionValida() || router.createUrlTree(['/login']);
};

export const roleGuard = (...roles: Array<1 | 2 | 3>): CanActivateFn => () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.tieneSesionValida()) return router.createUrlTree(['/login']);
  return auth.tieneRol(...roles) ? true : router.createUrlTree(['/acceso-denegado']);
};

export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.tieneSesionValida() ? router.createUrlTree(['/home']) : true;
};
