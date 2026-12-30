import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ProductoApi {
  id: number;
  codigo: string;
  nombre: string;
  descripcion: string | null;
  categoria_id: number;
  proveedor_id: number | null;
  unidad_medida: string;
  precio_compra: number | string;
  precio_venta: number | string;
  activo: boolean;
}

export interface CategoriaApi {
  id: number;
  nombre: string;
  activa: boolean;
}

export interface GuardarProductoApi {
  codigo: string;
  nombre: string;
  descripcion: string;
  categoria_id: number;
  precio_venta: number;
  stock: number;
  activo: boolean;
}

export interface InventarioApi {
  producto_id: number;
  stock: number;
}

@Injectable({ providedIn: 'root' })
export class ProductosService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = this.obtenerBaseUrl();

  listar(buscar = '', incluirInactivos = false): Observable<ProductoApi[]> {
    let params = new HttpParams();
    if (buscar.trim()) params = params.set('buscar', buscar.trim());
    if (incluirInactivos) params = params.set('incluir_inactivos', '1');
    return this.http.get<ProductoApi[]>(`${this.baseUrl}/productos`, { params });
  }

  listarCategorias(): Observable<CategoriaApi[]> {
    return this.http.get<CategoriaApi[]>(`${this.baseUrl}/categorias`);
  }

  listarInventario(sucursalId: number): Observable<InventarioApi[]> {
    const params = new HttpParams().set('sucursal_id', sucursalId);
    return this.http.get<InventarioApi[]>(`${this.baseUrl}/inventario`, { params });
  }

  crear(datos: GuardarProductoApi): Observable<ProductoApi> {
    return this.http.post<ProductoApi>(`${this.baseUrl}/productos`, datos);
  }

  actualizar(id: number, datos: GuardarProductoApi): Observable<ProductoApi> {
    return this.http.put<ProductoApi>(`${this.baseUrl}/productos/${id}`, datos);
  }

  desactivar(id: number): Observable<{ mensaje: string }> {
    return this.http.delete<{ mensaje: string }>(`${this.baseUrl}/productos/${id}`);
  }

  private obtenerBaseUrl(): string {
    if (environment.apiUrl.trim()) return environment.apiUrl.trim().replace(/\/$/, '');
    const host = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
    return `http://${host || 'localhost'}:3000/api`;
  }
}
