import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface InventarioRegistro {
  id: number;
  producto_id: number;
  sucursal_id: number;
  stock: number;
  stock_minimo: number;
  nombre: string;
  codigo: string;
  precio_venta: number;
}

export interface RegistroVentaApi {
  id: number;
  created_at: string;
  estado: string;
  metodo_pago: string;
  subtotal: number | string;
  iva: number | string;
  total: number | string;
  cliente?: { id: number; nombre: string };
  sucursal?: { id: number; nombre: string };
  usuario?: { id: number; nombre: string };
  detalles?: Array<{
    producto_id: number;
    cantidad: number;
    precio_unitario: number | string;
    subtotal: number | string;
    producto?: { id: number; nombre: string };
  }>;
}

export interface ClienteApi {
  id: number;
  nombre: string;
}

export interface SucursalApi { id: number; nombre: string; }

export interface CrearVentaApi {
  clienteId: number;
  metodoPago: 'efectivo' | 'tarjeta' | 'transferencia' | 'credito';
  items: Array<{ productoId: number; cantidad: number }>;
}

@Injectable({ providedIn: 'root' })
export class OperacionesService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl.trim()
    ? environment.apiUrl.trim().replace(/\/$/, '')
    : `http://${typeof window !== 'undefined' ? window.location.hostname : 'localhost'}:3000/api`;

  inventario(sucursalId: number): Observable<InventarioRegistro[]> {
    const params = new HttpParams().set('sucursal_id', sucursalId);
    return this.http.get<InventarioRegistro[]>(`${this.baseUrl}/inventario`, { params });
  }

  stockBajo(sucursalId: number): Observable<InventarioRegistro[]> {
    const params = new HttpParams().set('sucursal_id', sucursalId);
    return this.http.get<InventarioRegistro[]>(`${this.baseUrl}/inventario/stock-bajo`, { params });
  }

  ajustar(datos: { producto_id: number; cantidad: number; tipo: 'entrada' | 'salida'; motivo: string }) {
    return this.http.post<{ stock: number }>(`${this.baseUrl}/inventario/ajustes`, datos);
  }

  clientes(): Observable<ClienteApi[]> {
    return this.http.get<ClienteApi[]>(`${this.baseUrl}/clientes`);
  }

  sucursales(): Observable<SucursalApi[]> {
    return this.http.get<SucursalApi[]>(`${this.baseUrl}/sucursales`);
  }

  ventas(): Observable<RegistroVentaApi[]> {
    return this.http.get<RegistroVentaApi[]>(`${this.baseUrl}/ventas`);
  }

  registrarVenta(datos: CrearVentaApi): Observable<{ pedidoId: number }> {
    return this.http.post<{ pedidoId: number }>(`${this.baseUrl}/ventas`, datos);
  }
}
