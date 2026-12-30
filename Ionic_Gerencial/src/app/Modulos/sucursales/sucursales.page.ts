import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonBadge, IonButton, IonContent, IonHeader, IonIcon, IonSearchbar, IonTitle, IonToolbar } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addOutline, businessOutline, checkmarkCircleOutline, closeCircleOutline, createOutline, eyeOutline, locationOutline, trashOutline } from 'ionicons/icons';
import { firstValueFrom } from 'rxjs';
import { FormularioSucursalComponent, SucursalFormulario } from '../../Componentes/formulario-sucursal/formulario-sucursal.component';
import { DetalleSucursalComponent } from '../../Componentes/detalle-sucursal/detalle-sucursal.component';
import { AdministracionService, SucursalRegistro } from '../../Servicios/administracion.service';

@Component({
  selector: 'app-sucursales', standalone: true, templateUrl: './sucursales.page.html', styleUrls: ['./sucursales.page.scss'],
  imports: [CommonModule, FormsModule, IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonIcon, IonSearchbar, IonBadge, FormularioSucursalComponent, DetalleSucursalComponent],
})
export class SucursalesPage {
  mostrarFormulario = false; mostrarDetalle = false; cargando = false; guardando = false; busqueda = '';
  error = ''; mensaje = ''; sucursalSeleccionada: SucursalFormulario | null = null; sucursales: SucursalFormulario[] = [];
  constructor(private readonly administracion: AdministracionService, private readonly cdr: ChangeDetectorRef) {
    addIcons({ addOutline, eyeOutline, createOutline, trashOutline, businessOutline, locationOutline, checkmarkCircleOutline, closeCircleOutline });
  }
  ionViewWillEnter(): void { void this.cargar(); }
  get sucursalesFiltradas(): SucursalFormulario[] {
    const q = this.busqueda.toLowerCase().trim();
    return this.sucursales.filter((s) => `${s.nombre} ${s.direccion} ${s.telefono} ${s.ciudad}`.toLowerCase().includes(q));
  }
  get totalSucursales(): number { return this.sucursales.length; }
  get sucursalesActivas(): number { return this.sucursales.filter((s) => s.estado).length; }
  get sucursalesInactivas(): number { return this.sucursales.filter((s) => !s.estado).length; }
  abrirFormulario(): void { this.sucursalSeleccionada = null; this.mostrarDetalle = false; this.mostrarFormulario = true; this.error = ''; }
  editarSucursal(s: SucursalFormulario): void { this.sucursalSeleccionada = { ...s }; this.mostrarDetalle = false; this.mostrarFormulario = true; this.error = ''; }
  verDetalle(s: SucursalFormulario): void { this.sucursalSeleccionada = s; this.mostrarFormulario = false; this.mostrarDetalle = true; }
  async guardarSucursal(s: SucursalFormulario): Promise<void> {
    this.guardando = true; this.error = '';
    try { await firstValueFrom(this.administracion.guardarSucursal(this.aRegistro(s), s.id)); this.cancelarFormulario(); await this.cargar(); this.mensaje = 'Sucursal guardada.'; }
    catch (e: unknown) { this.error = this.mensajeDe(e, 'No se pudo guardar la sucursal.'); }
    finally { this.guardando = false; this.cdr.markForCheck(); }
  }
  async cambiarEstado(s: SucursalFormulario): Promise<void> {
    try { await firstValueFrom(this.administracion.guardarSucursal({ ...this.aRegistro(s), activa: !s.estado }, s.id)); await this.cargar(); }
    catch (e: unknown) { this.error = this.mensajeDe(e, 'No se pudo cambiar el estado.'); }
    finally { this.cdr.markForCheck(); }
  }
  async eliminarSucursal(s: SucursalFormulario): Promise<void> {
    if (!s.id || !window.confirm(`¿Desactivar la sucursal ${s.nombre}?`)) return;
    try { await firstValueFrom(this.administracion.desactivarSucursal(s.id)); await this.cargar(); }
    catch (e: unknown) { this.error = this.mensajeDe(e, 'No se pudo desactivar la sucursal.'); }
    finally { this.cdr.markForCheck(); }
  }
  cancelarFormulario(): void { this.mostrarFormulario = false; this.sucursalSeleccionada = null; }
  cerrarDetalle(): void { this.mostrarDetalle = false; this.sucursalSeleccionada = null; }
  private async cargar(): Promise<void> {
    this.cargando = true;
    this.cdr.markForCheck();
    try { this.sucursales = (await firstValueFrom(this.administracion.sucursales())).map((s) => this.aFormulario(s)); }
    catch (e: unknown) { this.error = this.mensajeDe(e, 'No se pudieron cargar las sucursales.'); }
    finally { this.cargando = false; this.cdr.markForCheck(); }
  }
  private aFormulario(s: SucursalRegistro): SucursalFormulario {
    return { id: s.id, nombre: s.nombre, direccion: s.direccion ?? '', telefono: s.telefono ?? '', ciudad: s.ciudad ?? '', estado: s.activa };
  }
  private aRegistro(s: SucursalFormulario): Partial<SucursalRegistro> {
    return { nombre: s.nombre.trim(), direccion: s.direccion.trim(), telefono: s.telefono.trim(), ciudad: s.ciudad.trim(), activa: s.estado };
  }
  private mensajeDe(e: unknown, fallback: string): string {
    if (e instanceof HttpErrorResponse) return e.error?.error || (e.status === 0 ? 'No se pudo conectar con la API.' : fallback);
    return e instanceof Error ? e.message : fallback;
  }
}
