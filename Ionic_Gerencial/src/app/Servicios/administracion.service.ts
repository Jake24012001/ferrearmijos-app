import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ClienteRegistro {
  id: number; nombre: string; cedula_ruc?: string; telefono?: string; email?: string;
  direccion?: string; activo: boolean;
}
export interface ProveedorRegistro {
  id: number; nombre: string; ruc?: string; telefono?: string; email?: string;
  direccion?: string; activo: boolean;
}
export interface SucursalRegistro {
  id: number; nombre: string; direccion?: string; ciudad?: string; telefono?: string; activa: boolean;
}
export interface UsuarioRegistro {
  id: number; nombre: string; email: string; rol_id: number; rol: string;
  sucursal_id: number | null; activo: boolean;
}

@Injectable({ providedIn: 'root' })
export class AdministracionService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl.trim()
    ? environment.apiUrl.trim().replace(/\/$/, '')
    : `http://${typeof window !== 'undefined' ? window.location.hostname : 'localhost'}:3000/api`;

  clientes(incluirInactivos = true): Observable<ClienteRegistro[]> {
    return this.http.get<ClienteRegistro[]>(`${this.baseUrl}/clientes`, { params: this.params(incluirInactivos) });
  }
  guardarCliente(datos: Partial<ClienteRegistro>, id?: number): Observable<ClienteRegistro | { cliente: ClienteRegistro }> {
    return id ? this.http.put<ClienteRegistro>(`${this.baseUrl}/clientes/${id}`, datos)
      : this.http.post<{ cliente: ClienteRegistro }>(`${this.baseUrl}/clientes`, datos);
  }
  desactivarCliente(id: number) { return this.http.delete(`${this.baseUrl}/clientes/${id}`); }

  proveedores(incluirInactivos = true): Observable<ProveedorRegistro[]> {
    return this.http.get<ProveedorRegistro[]>(`${this.baseUrl}/proveedores`, { params: this.params(incluirInactivos) });
  }
  guardarProveedor(datos: Partial<ProveedorRegistro>, id?: number): Observable<ProveedorRegistro | { proveedor: ProveedorRegistro }> {
    return id ? this.http.put<ProveedorRegistro>(`${this.baseUrl}/proveedores/${id}`, datos)
      : this.http.post<{ proveedor: ProveedorRegistro }>(`${this.baseUrl}/proveedores`, datos);
  }
  desactivarProveedor(id: number) { return this.http.delete(`${this.baseUrl}/proveedores/${id}`); }

  sucursales(incluirInactivas = true): Observable<SucursalRegistro[]> {
    return this.http.get<SucursalRegistro[]>(`${this.baseUrl}/sucursales`, { params: this.params(incluirInactivas) });
  }
  guardarSucursal(datos: Partial<SucursalRegistro>, id?: number): Observable<SucursalRegistro> {
    return id ? this.http.put<SucursalRegistro>(`${this.baseUrl}/sucursales/${id}`, datos)
      : this.http.post<SucursalRegistro>(`${this.baseUrl}/sucursales`, datos);
  }
  desactivarSucursal(id: number) { return this.http.delete(`${this.baseUrl}/sucursales/${id}`); }

  usuarios(): Observable<UsuarioRegistro[]> {
    return this.http.get<UsuarioRegistro[]>(`${this.baseUrl}/usuarios`);
  }
  guardarUsuario(datos: { nombre: string; email: string; password?: string; rol_id: number; sucursal_id: number | null; activo?: boolean }, id?: number): Observable<UsuarioRegistro> {
    return id ? this.http.put<UsuarioRegistro>(`${this.baseUrl}/usuarios/${id}`, datos)
      : this.http.post<UsuarioRegistro>(`${this.baseUrl}/usuarios`, datos);
  }
  desactivarUsuario(id: number) { return this.http.delete(`${this.baseUrl}/usuarios/${id}`); }

  private params(incluirInactivos: boolean): HttpParams {
    return incluirInactivos ? new HttpParams().set('incluir_inactivos', '1') : new HttpParams();
  }
}
