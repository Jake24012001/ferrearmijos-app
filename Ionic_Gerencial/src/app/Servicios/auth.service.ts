import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

export interface UsuarioSesion {
  id: number;
  nombre: string;
  email: string;
  rol_id: number;
  sucursal_id: number | null;
}

export type RolId = 1 | 2 | 3;

export interface RespuestaLogin {
  message: string;
  token: string;
  usuario: UsuarioSesion;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = this.obtenerBaseUrl();

  iniciarSesion(email: string, password: string): Observable<RespuestaLogin> {
    return this.http
      .post<RespuestaLogin>(`${this.baseUrl}/auth/login`, { email, password })
      .pipe(
        tap((respuesta) => {
          if (!respuesta.token || !respuesta.usuario) {
            throw new Error('El servidor devolvió una respuesta de acceso incompleta.');
          }

          localStorage.setItem('token', respuesta.token);
          localStorage.setItem('usuario', JSON.stringify(respuesta.usuario));
        }),
      );
  }

  cerrarSesion(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
  }

  obtenerUsuarioActual(): UsuarioSesion | null {
    const usuario = localStorage.getItem('usuario');
    if (!usuario) return null;
    try {
      return JSON.parse(usuario) as UsuarioSesion;
    } catch {
      return null;
    }
  }

  tieneRol(...roles: RolId[]): boolean {
    const usuario = this.obtenerUsuarioActual();
    return !!usuario && roles.includes(usuario.rol_id as RolId);
  }

  tieneSesionValida(): boolean {
    const token = localStorage.getItem('token');
    if (!token) return false;

    try {
      const segmento = token.split('.')[1];
      if (!segmento) throw new Error('Token mal formado');

      const base64 = segmento.replace(/-/g, '+').replace(/_/g, '/');
      const paddedBase64 = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=');
      const payload = JSON.parse(atob(paddedBase64));
      const vigente = typeof payload.exp === 'number' && payload.exp * 1000 > Date.now();

      if (!vigente) this.cerrarSesion();
      return vigente;
    } catch {
      this.cerrarSesion();
      return false;
    }
  }

  private obtenerBaseUrl(): string {
    if (environment.apiUrl.trim()) return environment.apiUrl.trim().replace(/\/$/, '');

    const host = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
    return `http://${host || 'localhost'}:3000/api`;
  }
}
