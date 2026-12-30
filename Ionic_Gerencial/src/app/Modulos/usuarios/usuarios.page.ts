import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonBadge, IonButton, IonContent, IonHeader, IonIcon, IonSearchbar, IonTitle, IonToolbar } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addOutline, checkmarkCircleOutline, closeCircleOutline, createOutline, eyeOutline, peopleOutline, trashOutline } from 'ionicons/icons';
import { firstValueFrom } from 'rxjs';
import { UsuarioFormulario, FormularioUsuarioComponent } from '../../Componentes/formulario-usuario/formulario-usuario.component';
import { DetalleUsuarioComponent } from '../../Componentes/detalle-usuario/detalle-usuario.component';
import { TarjetaRolComponent } from '../../Componentes/tarjeta-rol/tarjeta-rol.component';
import { AdministracionService, SucursalRegistro, UsuarioRegistro } from '../../Servicios/administracion.service';

@Component({
  selector: 'app-usuarios', standalone: true, templateUrl: './usuarios.page.html', styleUrls: ['./usuarios.page.scss'],
  imports: [CommonModule, FormsModule, IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonIcon, IonSearchbar, IonBadge, FormularioUsuarioComponent, DetalleUsuarioComponent, TarjetaRolComponent],
})
export class UsuariosPage {
  usuarios: UsuarioFormulario[] = []; sucursales: SucursalRegistro[] = [];
  usuarioSeleccionado: UsuarioFormulario | null = null; usuarioOriginal: UsuarioFormulario | null = null;
  mostrarFormulario = false; mostrarDetalle = false; cargando = false; guardando = false; busqueda = ''; error = ''; mensaje = '';
  constructor(private readonly administracion: AdministracionService, private readonly cdr: ChangeDetectorRef) { addIcons({ addOutline, peopleOutline, createOutline, eyeOutline, trashOutline, checkmarkCircleOutline, closeCircleOutline }); }
  ionViewWillEnter(): void { void this.cargar(); }
  get usuariosFiltrados(): UsuarioFormulario[] {
    const texto = this.busqueda.toLowerCase().trim();
    return this.usuarios.filter((u) => `${u.nombres} ${u.apellidos} ${u.correo} ${u.rol} ${u.sucursal}`.toLowerCase().includes(texto));
  }
  get cantidadPorRol() {
    return {
      admin: this.usuarios.filter((u) => u.rolId === 1).length,
      vendedor: this.usuarios.filter((u) => u.rolId === 2).length,
      bodeguero: this.usuarios.filter((u) => u.rolId === 3).length,
    };
  }
  abrirFormulario(): void { this.usuarioSeleccionado = null; this.usuarioOriginal = null; this.mostrarFormulario = true; this.error = ''; }
  editarUsuario(u: UsuarioFormulario): void { this.usuarioOriginal = u; this.usuarioSeleccionado = { ...u }; this.mostrarFormulario = true; this.error = ''; }
  verDetalle(u: UsuarioFormulario): void { this.usuarioSeleccionado = u; this.mostrarDetalle = true; }
  async guardarUsuario(u: UsuarioFormulario): Promise<void> {
    this.guardando = true; this.error = '';
    const datos = { nombre: `${u.nombres} ${u.apellidos}`.trim(), email: u.correo.trim().toLowerCase(), password: u.contrasena || undefined, rol_id: u.rolId ?? 2, sucursal_id: u.sucursalId ?? null, activo: u.estado };
    try { await firstValueFrom(this.administracion.guardarUsuario(datos, u.id)); this.cancelarFormulario(); await this.cargar(); this.mensaje = 'Usuario guardado.'; }
    catch (e: unknown) { this.error = this.mensajeDe(e, 'No se pudo guardar el usuario.'); }
    finally { this.guardando = false; this.cdr.markForCheck(); }
  }
  async cambiarEstado(u: UsuarioFormulario): Promise<void> {
    if (!u.id) return;
    try { await firstValueFrom(this.administracion.guardarUsuario({ nombre: `${u.nombres} ${u.apellidos}`.trim(), email: u.correo, rol_id: u.rolId ?? 2, sucursal_id: u.sucursalId ?? null, activo: !u.estado }, u.id)); await this.cargar(); }
    catch (e: unknown) { this.error = this.mensajeDe(e, 'No se pudo cambiar el estado.'); }
    finally { this.cdr.markForCheck(); }
  }
  async eliminarUsuario(u: UsuarioFormulario): Promise<void> {
    if (!u.id || !window.confirm(`¿Desactivar al usuario ${u.nombres} ${u.apellidos}?`)) return;
    try { await firstValueFrom(this.administracion.desactivarUsuario(u.id)); await this.cargar(); }
    catch (e: unknown) { this.error = this.mensajeDe(e, 'No se pudo desactivar el usuario.'); }
    finally { this.cdr.markForCheck(); }
  }
  cancelarFormulario(): void { this.mostrarFormulario = false; this.usuarioSeleccionado = null; this.usuarioOriginal = null; }
  cerrarDetalle(): void { this.mostrarDetalle = false; this.usuarioSeleccionado = null; }
  private async cargar(): Promise<void> {
    this.cargando = true;
    this.cdr.markForCheck();
    try {
      const [usuarios, sucursales] = await Promise.all([firstValueFrom(this.administracion.usuarios()), firstValueFrom(this.administracion.sucursales())]);
      this.sucursales = sucursales.filter((s) => s.activa);
      this.usuarios = usuarios.map((u) => this.aFormulario(u));
    } catch (e: unknown) { this.error = this.mensajeDe(e, 'No se pudieron cargar los usuarios.'); }
    finally { this.cargando = false; this.cdr.markForCheck(); }
  }
  private aFormulario(u: UsuarioRegistro): UsuarioFormulario {
    const partes = u.nombre.trim().split(/\s+/); const nombres = partes.shift() ?? ''; const apellidos = partes.join(' ');
    const rol = u.rol_id === 1 ? 'Administrador' : u.rol_id === 2 ? 'Vendedor' : 'Bodeguero';
    return { id: u.id, rolId: u.rol_id, sucursalId: u.sucursal_id, nombres, apellidos, correo: u.email, contrasena: '', rol, sucursal: this.sucursales.find((s) => s.id === u.sucursal_id)?.nombre ?? '', estado: u.activo };
  }
  private mensajeDe(e: unknown, fallback: string): string {
    if (e instanceof HttpErrorResponse) return e.error?.error || (e.status === 0 ? 'No se pudo conectar con la API.' : fallback);
    return e instanceof Error ? e.message : fallback;
  }
}
