import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonBadge, IonButton, IonContent, IonHeader, IonIcon, IonSearchbar, IonTitle, IonToolbar } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addOutline, businessOutline, checkmarkCircleOutline, closeCircleOutline, createOutline, eyeOutline, peopleOutline, trashOutline } from 'ionicons/icons';
import { firstValueFrom } from 'rxjs';
import { FormularioProveedorComponent, ProveedorFormulario } from '../../Componentes/formulario-proveedor/formulario-proveedor.component';
import { DetalleProveedorComponent } from '../../Componentes/detalle-proveedor/detalle-proveedor.component';
import { AdministracionService, ProveedorRegistro } from '../../Servicios/administracion.service';

@Component({
  selector: 'app-proveedores', standalone: true, templateUrl: './proveedores.page.html', styleUrls: ['./proveedores.page.scss'],
  imports: [CommonModule, FormsModule, IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonIcon, IonSearchbar, IonBadge, FormularioProveedorComponent, DetalleProveedorComponent],
})
export class ProveedoresPage {
  busqueda = ''; mostrarFormulario = false; mostrarDetalle = false; cargando = false; guardando = false;
  error = ''; mensaje = ''; proveedorSeleccionado: ProveedorFormulario | null = null; proveedorOriginal: ProveedorFormulario | null = null;
  proveedores: ProveedorFormulario[] = [];
  constructor(private readonly administracion: AdministracionService, private readonly cdr: ChangeDetectorRef) {
    addIcons({ addOutline, eyeOutline, createOutline, trashOutline, businessOutline, peopleOutline, checkmarkCircleOutline, closeCircleOutline });
  }
  ionViewWillEnter(): void { void this.cargar(); }
  get proveedoresFiltrados(): ProveedorFormulario[] {
    const q = this.busqueda.toLowerCase().trim();
    return this.proveedores.filter((p) => `${p.nombre} ${p.ruc} ${p.correo} ${p.telefono} ${p.direccion}`.toLowerCase().includes(q));
  }
  get totalProveedores(): number { return this.proveedores.length; }
  get proveedoresActivos(): number { return this.proveedores.filter((p) => p.estado).length; }
  get proveedoresInactivos(): number { return this.proveedores.filter((p) => !p.estado).length; }
  get proveedoresConCorreo(): number { return this.proveedores.filter((p) => !!p.correo).length; }
  abrirFormulario(): void { this.proveedorSeleccionado = null; this.proveedorOriginal = null; this.mostrarDetalle = false; this.mostrarFormulario = true; this.error = ''; }
  editarProveedor(p: ProveedorFormulario): void { this.proveedorOriginal = p; this.proveedorSeleccionado = { ...p }; this.mostrarDetalle = false; this.mostrarFormulario = true; this.error = ''; }
  verDetalle(p: ProveedorFormulario): void { this.proveedorSeleccionado = p; this.mostrarFormulario = false; this.mostrarDetalle = true; }
  async guardarProveedor(formulario: ProveedorFormulario): Promise<void> {
    this.guardando = true; this.error = '';
    try {
      await firstValueFrom(this.administracion.guardarProveedor(this.aRegistro(formulario), formulario.id));
      this.cancelarFormulario(); await this.cargar(); this.mensaje = 'Proveedor guardado.';
    } catch (e: unknown) { this.error = this.mensajeDe(e, 'No se pudo guardar el proveedor.'); }
    finally { this.guardando = false; this.cdr.markForCheck(); }
  }
  async cambiarEstado(p: ProveedorFormulario): Promise<void> {
    try { await firstValueFrom(this.administracion.guardarProveedor({ ...this.aRegistro(p), activo: !p.estado }, p.id)); await this.cargar(); }
    catch (e: unknown) { this.error = this.mensajeDe(e, 'No se pudo cambiar el estado.'); }
    finally { this.cdr.markForCheck(); }
  }
  async eliminarProveedor(p: ProveedorFormulario): Promise<void> {
    if (!p.id || !window.confirm(`¿Desactivar al proveedor ${p.nombre}?`)) return;
    try { await firstValueFrom(this.administracion.desactivarProveedor(p.id)); await this.cargar(); }
    catch (e: unknown) { this.error = this.mensajeDe(e, 'No se pudo desactivar el proveedor.'); }
    finally { this.cdr.markForCheck(); }
  }
  cancelarFormulario(): void { this.mostrarFormulario = false; this.proveedorSeleccionado = null; this.proveedorOriginal = null; }
  cerrarDetalle(): void { this.mostrarDetalle = false; this.proveedorSeleccionado = null; }
  private async cargar(): Promise<void> {
    this.cargando = true;
    this.cdr.markForCheck();
    try { this.proveedores = (await firstValueFrom(this.administracion.proveedores())).map((p) => this.aFormulario(p)); }
    catch (e: unknown) { this.error = this.mensajeDe(e, 'No se pudieron cargar los proveedores.'); }
    finally { this.cargando = false; this.cdr.markForCheck(); }
  }
  private aFormulario(p: ProveedorRegistro): ProveedorFormulario {
    return { id: p.id, nombre: p.nombre, ruc: p.ruc ?? '', contacto: '', correo: p.email ?? '', telefono: p.telefono ?? '', direccion: p.direccion ?? '', sucursales: [], estado: p.activo };
  }
  private aRegistro(p: ProveedorFormulario): Partial<ProveedorRegistro> {
    return { nombre: p.nombre.trim(), ruc: p.ruc.trim(), email: p.correo.trim(), telefono: p.telefono.trim(), direccion: p.direccion.trim(), activo: p.estado };
  }
  private mensajeDe(e: unknown, fallback: string): string {
    if (e instanceof HttpErrorResponse) return e.error?.error || (e.status === 0 ? 'No se pudo conectar con la API.' : fallback);
    return e instanceof Error ? e.message : fallback;
  }
}
