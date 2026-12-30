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
  IonInput,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addOutline, alertCircleOutline, cubeOutline, removeOutline } from 'ionicons/icons';
import { firstValueFrom } from 'rxjs';
import { InventarioRegistro, OperacionesService } from '../../Servicios/operaciones.service';

@Component({
  selector: 'app-inventario',
  standalone: true,
  templateUrl: './inventario.page.html',
  styleUrls: ['./inventario.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonBadge,
    IonButton,
    IonIcon,
    IonInput,
    IonItem,
    IonLabel,
    IonSelect,
    IonSelectOption,
  ],
})
export class InventarioPage {
  registros: InventarioRegistro[] = [];
  stockBajo = new Set<number>();
  sucursalId = 0;
  busqueda = '';
  cargando = false;
  guardando = false;
  mostrarAjuste = false;
  error = '';
  mensaje = '';
  productoId = 0;
  cantidad = 1;
  tipo: 'entrada' | 'salida' = 'entrada';
  motivo = '';

  constructor(private readonly operaciones: OperacionesService, private readonly cdr: ChangeDetectorRef) {
    addIcons({ addOutline, alertCircleOutline, cubeOutline, removeOutline });
  }

  ionViewWillEnter(): void {
    try {
      const usuario = JSON.parse(localStorage.getItem('usuario') ?? 'null');
      this.sucursalId = Number(usuario?.sucursal_id) || 0;
    } catch {
      this.sucursalId = 0;
    }
    void this.cargar();
  }

  get registrosFiltrados(): InventarioRegistro[] {
    const texto = this.busqueda.trim().toLowerCase();
    return this.registros.filter((r) => `${r.nombre} ${r.codigo}`.toLowerCase().includes(texto));
  }

  get productoSeleccionadoNombre(): string {
    return this.registros.find((r) => r.producto_id === this.productoId)?.nombre ?? '';
  }

  async cargar(): Promise<void> {
    if (!this.sucursalId) {
      this.error = 'Tu usuario no tiene una sucursal asignada. Asigna una sucursal para consultar inventario.';
      return;
    }
    this.cargando = true;
    this.error = '';
    this.cdr.markForCheck();
    try {
      const [registros, bajos] = await Promise.all([
        firstValueFrom(this.operaciones.inventario(this.sucursalId)),
        firstValueFrom(this.operaciones.stockBajo(this.sucursalId)),
      ]);
      this.registros = registros;
      this.stockBajo = new Set(bajos.map((r) => r.producto_id));
    } catch (error: unknown) {
      this.error = this.mensajeDe(error, 'No se pudo cargar el inventario.');
    } finally {
      this.cargando = false;
      this.cdr.markForCheck();
    }
  }

  abrirAjuste(registro: InventarioRegistro): void {
    this.productoId = registro.producto_id;
    this.cantidad = 1;
    this.tipo = 'entrada';
    this.motivo = '';
    this.mensaje = '';
    this.error = '';
    this.mostrarAjuste = true;
  }

  async guardarAjuste(): Promise<void> {
    if (!Number.isInteger(Number(this.cantidad)) || Number(this.cantidad) < 1 || !this.motivo.trim()) {
      this.error = 'Indica una cantidad entera positiva y el motivo del movimiento.';
      return;
    }
    this.guardando = true;
    this.error = '';
    try {
      await firstValueFrom(this.operaciones.ajustar({
        producto_id: this.productoId,
        cantidad: Number(this.cantidad),
        tipo: this.tipo,
        motivo: this.motivo.trim(),
      }));
      this.mostrarAjuste = false;
      this.mensaje = 'Movimiento de inventario registrado.';
      await this.cargar();
    } catch (error: unknown) {
      this.error = this.mensajeDe(error, 'No se pudo registrar el movimiento.');
    } finally {
      this.guardando = false;
      this.cdr.markForCheck();
    }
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
