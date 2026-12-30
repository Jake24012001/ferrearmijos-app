import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonBadge,
  IonButton,
  IonContent,
  IonHeader,
  IonIcon,
  IonSearchbar,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  addOutline,
  cartOutline,
  cashOutline,
  checkmarkCircleOutline,
  eyeOutline,
  timeOutline,
} from 'ionicons/icons';
import { firstValueFrom } from 'rxjs';
import { FormularioVentaComponent, ProductoVenta, VentaFormulario } from '../../Componentes/formulario-venta/formulario-venta.component';
import { DetalleVentaComponent } from '../../Componentes/detalle-venta/detalle-venta.component';
import { ResumenVentaComponent } from '../../Componentes/resumen-venta/resumen-venta.component';
import { OperacionesService, RegistroVentaApi } from '../../Servicios/operaciones.service';

@Component({
  selector: 'app-ventas',
  standalone: true,
  templateUrl: './ventas.page.html',
  styleUrls: ['./ventas.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonIcon,
    IonSearchbar,
    IonBadge,
    FormularioVentaComponent,
    DetalleVentaComponent,
    ResumenVentaComponent,
  ],
})
export class VentasPage {
  busqueda = '';
  mostrarFormulario = false;
  mostrarDetalle = false;
  cargando = false;
  guardando = false;
  error = '';
  mensaje = '';
  ventaSeleccionada: VentaFormulario | null = null;
  ventas: VentaFormulario[] = [];
  productosDisponibles: ProductoVenta[] = [];
  clientesDisponibles: Array<{ id: number; nombre: string }> = [];
  vendedorActual = '';
  sucursalActual = '';
  usuarioSucursalId = 0;

  constructor(private readonly operaciones: OperacionesService, private readonly cdr: ChangeDetectorRef) {
    addIcons({ addOutline, cartOutline, cashOutline, checkmarkCircleOutline, eyeOutline, timeOutline });
  }

  ionViewWillEnter(): void { void this.cargar(); }

  get ventasFiltradas(): VentaFormulario[] {
    const texto = this.busqueda.toLowerCase().trim();
    return this.ventas.filter((venta) =>
      `${venta.numero} ${venta.cliente} ${venta.vendedor} ${venta.sucursal}`.toLowerCase().includes(texto),
    );
  }

  get totalVentas(): number { return this.ventas.length; }
  get ventasCompletadas(): number { return this.ventas.filter((v) => v.estado === 'Completada').length; }
  get ventasPendientes(): number { return this.ventas.filter((v) => v.estado === 'Pendiente').length; }
  get ingresosTotales(): number {
    return this.ventas.filter((v) => v.estado === 'Completada').reduce((sum, venta) => sum + this.calcularTotal(venta), 0);
  }

  calcularSubtotal(venta: VentaFormulario): number {
    return venta.subtotalRegistrado ?? venta.productos.reduce((sum, item) => sum + item.cantidad * item.precio, 0);
  }

  calcularTotal(venta: VentaFormulario): number {
    return venta.totalRegistrado ?? this.calcularSubtotal(venta) * 1.15;
  }

  calcularIva(venta: VentaFormulario): number {
    return venta.ivaRegistrado ?? this.calcularTotal(venta) - this.calcularSubtotal(venta);
  }

  abrirFormulario(): void {
    this.ventaSeleccionada = null;
    this.mostrarDetalle = false;
    this.error = '';
    this.mensaje = '';
    this.mostrarFormulario = true;
  }

  verDetalle(venta: VentaFormulario): void {
    this.ventaSeleccionada = venta;
    this.mostrarFormulario = false;
    this.mostrarDetalle = true;
  }

  async guardarVenta(venta: VentaFormulario): Promise<void> {
    if (!this.usuarioSucursalId) {
      this.error = 'El usuario no tiene una sucursal asignada.';
      return;
    }
    const clienteId = venta.clienteId ?? 1;
    const metodoPago = venta.metodoPago.toLowerCase() as 'efectivo' | 'tarjeta' | 'transferencia' | 'credito';
    this.guardando = true;
    this.error = '';
    try {
      await firstValueFrom(this.operaciones.registrarVenta({
        clienteId,
        metodoPago,
        items: venta.productos.map((producto) => ({
          productoId: producto.productoId,
          cantidad: Number(producto.cantidad),
        })),
      }));
      this.cancelarFormulario();
      await this.cargar();
      this.mensaje = 'Venta registrada y existencias actualizadas.';
    } catch (error: unknown) {
      this.error = this.mensajeDe(error, 'No se pudo registrar la venta.');
    } finally {
      this.guardando = false;
      this.cdr.markForCheck();
    }
  }

  cancelarFormulario(): void {
    this.mostrarFormulario = false;
    this.ventaSeleccionada = null;
  }

  cerrarDetalle(): void {
    this.mostrarDetalle = false;
    this.ventaSeleccionada = null;
  }

  private async cargar(): Promise<void> {
    this.cargando = true;
    this.error = '';
    this.cdr.markForCheck();
    try {
      const usuario = JSON.parse(localStorage.getItem('usuario') ?? 'null');
      this.vendedorActual = String(usuario?.nombre ?? '');
      this.usuarioSucursalId = Number(usuario?.sucursal_id) || 0;

      const [clientes, sucursales, ventas] = await Promise.all([
        firstValueFrom(this.operaciones.clientes()),
        firstValueFrom(this.operaciones.sucursales()),
        firstValueFrom(this.operaciones.ventas()),
      ]);
      this.clientesDisponibles = clientes;
      this.sucursalActual = sucursales.find((s) => s.id === this.usuarioSucursalId)?.nombre ?? '';
      this.ventas = ventas.map((venta) => this.aVenta(venta));

      if (this.usuarioSucursalId) {
        const inventario = await firstValueFrom(this.operaciones.inventario(this.usuarioSucursalId));
        this.productosDisponibles = inventario.map((item) => ({
          productoId: item.producto_id,
          nombre: item.nombre,
          precio: Number(item.precio_venta) || 0,
          cantidad: 1,
          stock: item.stock,
        }));
      }
    } catch (error: unknown) {
      this.error = this.mensajeDe(error, 'No se pudieron cargar los datos de ventas.');
    } finally {
      this.cargando = false;
      this.cdr.markForCheck();
    }
  }

  private aVenta(api: RegistroVentaApi): VentaFormulario {
    const productos = (api.detalles ?? []).map((detalle) => ({
      productoId: detalle.producto_id,
      nombre: detalle.producto?.nombre ?? `Producto ${detalle.producto_id}`,
      cantidad: Number(detalle.cantidad),
      precio: Number(detalle.precio_unitario),
    }));
    const estado = api.estado === 'pagado' ? 'Completada' : api.estado === 'pendiente' ? 'Pendiente' : 'Anulada';
    const clienteNombre = api.cliente?.nombre ?? 'Consumidor final';
    return {
      id: api.id,
      numero: `VTA-${String(api.id).padStart(5, '0')}`,
      fecha: api.created_at,
      cliente: clienteNombre,
      clienteId: api.cliente?.id ?? 1,
      vendedor: api.usuario?.nombre ?? '—',
      sucursal: api.sucursal?.nombre ?? '—',
      productos,
      metodoPago: api.metodo_pago,
      estado,
      subtotalRegistrado: Number(api.subtotal),
      ivaRegistrado: Number(api.iva),
      totalRegistrado: Number(api.total),
    };
  }

  private mensajeDe(error: unknown, predeterminado: string): string {
    if (error instanceof HttpErrorResponse) {
      return error.error?.error || (error.status === 0
        ? 'No se pudo conectar con la API. Revisa que el backend esté activo.'
        : predeterminado);
    }
    return error instanceof Error ? error.message : predeterminado;
  }
}
