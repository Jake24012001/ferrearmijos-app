import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonBadge, IonButton, IonContent, IonHeader, IonIcon, IonSearchbar, IonTitle, IonToolbar } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addOutline, checkmarkCircleOutline, closeCircleOutline, createOutline, eyeOutline, peopleOutline, personOutline, trashOutline } from 'ionicons/icons';
import { firstValueFrom } from 'rxjs';
import { ClienteFormulario } from '../../Componentes/formulario-cliente/formulario-cliente.component';
import { FormularioClienteComponent } from '../../Componentes/formulario-cliente/formulario-cliente.component';
import { DetalleClienteComponent } from '../../Componentes/detalle-cliente/detalle-cliente.component';
import { AdministracionService, ClienteRegistro } from '../../Servicios/administracion.service';

@Component({
  selector: 'app-clientes', standalone: true, templateUrl: './clientes.page.html', styleUrls: ['./clientes.page.scss'],
  imports: [CommonModule, FormsModule, IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonIcon, IonSearchbar, IonBadge, FormularioClienteComponent, DetalleClienteComponent],
})
export class ClientesPage {
  busqueda = ''; mostrarFormulario = false; mostrarDetalle = false; cargando = false; guardando = false;
  error = ''; mensaje = ''; clientes: ClienteFormulario[] = []; clienteSeleccionado: ClienteFormulario | null = null;
  constructor(private readonly administracion: AdministracionService, private readonly cdr: ChangeDetectorRef) {
    addIcons({ addOutline, eyeOutline, createOutline, trashOutline, peopleOutline, personOutline, checkmarkCircleOutline, closeCircleOutline });
  }
  ionViewWillEnter(): void { void this.cargar(); }
  get clientesFiltrados(): ClienteFormulario[] {
    const q = this.busqueda.toLowerCase().trim();
    return this.clientes.filter((c) => `${c.nombres} ${c.apellidos} ${c.identificacion} ${c.correo} ${c.telefono}`.toLowerCase().includes(q));
  }
  get totalClientes(): number { return this.clientes.length; }
  get clientesActivos(): number { return this.clientes.filter((c) => c.estado).length; }
  get clientesInactivos(): number { return this.clientes.filter((c) => !c.estado).length; }
  abrirFormulario(): void { this.error = ''; this.clienteSeleccionado = null; this.mostrarFormulario = true; this.mostrarDetalle = false; }
  editarCliente(cliente: ClienteFormulario): void { this.error = ''; this.clienteSeleccionado = { ...cliente }; this.mostrarFormulario = true; this.mostrarDetalle = false; }
  verDetalle(cliente: ClienteFormulario): void { this.clienteSeleccionado = cliente; this.mostrarDetalle = true; this.mostrarFormulario = false; }
  async guardarCliente(formulario: ClienteFormulario): Promise<void> {
    this.guardando = true; this.error = '';
    const datos = this.aRegistro(formulario);
    try {
      await firstValueFrom(this.administracion.guardarCliente(datos, formulario.id));
      this.cancelarFormulario(); await this.cargar(); this.mensaje = 'Cliente guardado.';
    } catch (e: unknown) { this.error = this.mensajeDe(e, 'No se pudo guardar el cliente.'); }
    finally { this.guardando = false; this.cdr.markForCheck(); }
  }
  async cambiarEstado(cliente: ClienteFormulario): Promise<void> {
    this.error = '';
    try {
      await firstValueFrom(this.administracion.guardarCliente({ ...this.aRegistro(cliente), activo: !cliente.estado }, cliente.id));
      await this.cargar(); this.mensaje = cliente.estado ? 'Cliente desactivado.' : 'Cliente activado.';
    } catch (e: unknown) { this.error = this.mensajeDe(e, 'No se pudo cambiar el estado.'); }
    finally { this.cdr.markForCheck(); }
  }
  async eliminarCliente(cliente: ClienteFormulario): Promise<void> {
    if (!cliente.id || !window.confirm(`¿Desactivar al cliente ${cliente.nombres} ${cliente.apellidos}?`)) return;
    try { await firstValueFrom(this.administracion.desactivarCliente(cliente.id)); await this.cargar(); }
    catch (e: unknown) { this.error = this.mensajeDe(e, 'No se pudo desactivar el cliente.'); }
    finally { this.cdr.markForCheck(); }
  }
  cancelarFormulario(): void { this.mostrarFormulario = false; this.clienteSeleccionado = null; }
  cerrarDetalle(): void { this.mostrarDetalle = false; this.clienteSeleccionado = null; }
  private async cargar(): Promise<void> {
    this.cargando = true;
    this.cdr.markForCheck();
    try { this.clientes = (await firstValueFrom(this.administracion.clientes())).map((c) => this.aFormulario(c)); }
    catch (e: unknown) { this.error = this.mensajeDe(e, 'No se pudieron cargar los clientes.'); }
    finally { this.cargando = false; this.cdr.markForCheck(); }
  }
  private aFormulario(c: ClienteRegistro): ClienteFormulario {
    const palabras = c.nombre.trim().split(/\s+/); const nombres = palabras.shift() ?? ''; const apellidos = palabras.join(' ');
    return { id: c.id, nombres, apellidos, tipoIdentificacion: c.cedula_ruc?.length === 13 ? 'RUC' : 'Cédula', identificacion: c.cedula_ruc ?? '', telefono: c.telefono ?? '', correo: c.email ?? '', direccion: c.direccion ?? '', estado: c.activo };
  }
  private aRegistro(c: ClienteFormulario): Partial<ClienteRegistro> {
    return { nombre: `${c.nombres} ${c.apellidos}`.trim(), cedula_ruc: c.identificacion.trim(), telefono: c.telefono.trim(), email: c.correo.trim(), direccion: c.direccion.trim(), activo: c.estado };
  }
  private mensajeDe(e: unknown, fallback: string): string {
    if (e instanceof HttpErrorResponse) return e.error?.error || (e.status === 0 ? 'No se pudo conectar con la API.' : fallback);
    return e instanceof Error ? e.message : fallback;
  }
}
