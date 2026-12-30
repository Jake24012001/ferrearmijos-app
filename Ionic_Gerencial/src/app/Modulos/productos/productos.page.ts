import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonIcon, IonButton } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addOutline, cubeOutline, trashOutline } from 'ionicons/icons';
import { firstValueFrom } from 'rxjs';

import { BuscadorComponent } from '../../Componentes/buscador/buscador.component';
import { FiltrosComponent } from '../../Componentes/filtros/filtros.component';
import { DetalleProductoComponent } from '../../Componentes/detalle-producto/detalle-producto.component';
import {
  FormularioProductoComponent,
  ProductoFormulario,
} from '../../Componentes/formulario-producto/formulario-producto.component';
import { FilaTabla, TablaDatosComponent } from '../../Componentes/tabla-datos/tabla-datos.component';
import {
  CategoriaApi,
  GuardarProductoApi,
  ProductoApi,
  ProductosService,
} from '../../Servicios/productos.service';

interface ProductoFila extends FilaTabla {
  id: number;
  categoriaId: number;
  precioNumerico: number;
  activo: boolean;
}

@Component({
  selector: 'app-productos',
  standalone: true,
  templateUrl: './productos.page.html',
  styleUrls: ['./productos.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonIcon,
    IonButton,
    BuscadorComponent,
    FiltrosComponent,
    TablaDatosComponent,
    FormularioProductoComponent,
    DetalleProductoComponent,
  ],
})
export class ProductosPage {
  terminoBusqueda = '';
  estadoSeleccionado = 'Todos';
  mostrarFormulario = false;
  mostrarDetalle = false;
  cargando = false;
  guardando = false;
  mostrandoConfirmacion = false;
  mensajeError = '';
  mensajeEstado = '';
  productoEditar: ProductoFormulario | null = null;
  productoSeleccionado: ProductoFila | null = null;
  productoEliminar: ProductoFila | null = null;
  productos: ProductoFila[] = [];
  categorias: CategoriaApi[] = [];

  constructor(private readonly servicio: ProductosService, private readonly cdr: ChangeDetectorRef) {
    addIcons({ cubeOutline, addOutline, trashOutline });
  }

  ionViewWillEnter(): void {
    void this.cargarDatos();
  }

  get productosFiltrados(): ProductoFila[] {
    const texto = this.terminoBusqueda.trim().toLowerCase();
    return this.productos.filter((producto) => {
      const coincideTexto =
        String(producto['nombre']).toLowerCase().includes(texto) ||
        String(producto['codigo']).toLowerCase().includes(texto);
      const coincideEstado =
        this.estadoSeleccionado === 'Todos' ||
        String(producto['estado']).toLowerCase() === this.estadoSeleccionado.toLowerCase();
      return coincideTexto && coincideEstado;
    });
  }

  buscarProductos(texto: string): void {
    this.terminoBusqueda = texto;
  }

  filtrarProductos(estado: string): void {
    this.estadoSeleccionado = estado;
  }

  verProducto(fila: FilaTabla): void {
    this.productoSeleccionado = fila as ProductoFila;
    this.mostrarDetalle = true;
  }

  cerrarDetalle(): void {
    this.mostrarDetalle = false;
    this.productoSeleccionado = null;
  }

  nuevoProducto(): void {
    this.mensajeError = '';
    this.productoEditar = null;
    this.mostrarFormulario = true;
  }

  editarProducto(fila: FilaTabla): void {
    const producto = fila as ProductoFila;
    this.mensajeError = '';
    this.productoEditar = {
      id: producto.id,
      categoriaId: producto.categoriaId,
      codigo: String(producto['codigo']),
      nombre: String(producto['nombre']),
      categoria: String(producto['categoria']),
      descripcion: String(producto['descripcion'] ?? ''),
      precio: producto.precioNumerico,
      stock: Number(producto['stock'] ?? 0),
      estado: producto.activo ? 'Activo' : 'Inactivo',
    };
    this.mostrarFormulario = true;
  }

  async guardarProducto(formulario: ProductoFormulario): Promise<void> {
    const categoria = this.categorias.find((item) => item.nombre === formulario.categoria);
    const categoriaId = formulario.categoriaId ?? categoria?.id;
    if (!categoriaId) {
      this.mensajeError = 'Selecciona una categoría válida.';
      return;
    }

    const datos: GuardarProductoApi = {
      codigo: formulario.codigo.trim(),
      nombre: formulario.nombre.trim(),
      descripcion: formulario.descripcion.trim(),
      categoria_id: categoriaId,
      precio_venta: Number(formulario.precio),
      stock: Number(formulario.stock),
      activo: formulario.estado === 'Activo',
    };

    this.guardando = true;
    this.mensajeError = '';
    try {
      if (formulario.id) {
        await firstValueFrom(this.servicio.actualizar(formulario.id, datos));
      } else {
        await firstValueFrom(this.servicio.crear(datos));
      }
      this.cancelarFormulario();
      await this.cargarProductos();
      this.mensajeEstado = formulario.id ? 'Producto actualizado.' : 'Producto creado.';
    } catch (error: unknown) {
      this.mensajeError = this.mensajeDe(error, 'No se pudo guardar el producto.');
    } finally {
      this.guardando = false;
      this.cdr.markForCheck();
    }
  }

  eliminarProducto(fila: FilaTabla): void {
    this.productoEliminar = fila as ProductoFila;
    this.mostrandoConfirmacion = true;
  }

  cancelarEliminar(): void {
    this.productoEliminar = null;
    this.mostrandoConfirmacion = false;
  }

  async confirmarEliminar(): Promise<void> {
    const producto = this.productoEliminar;
    if (!producto) return;

    this.guardando = true;
    this.mensajeError = '';
    try {
      await firstValueFrom(this.servicio.desactivar(producto.id));
      this.cancelarEliminar();
      await this.cargarProductos();
      this.mensajeEstado = 'Producto desactivado.';
    } catch (error: unknown) {
      this.mensajeError = this.mensajeDe(error, 'No se pudo desactivar el producto.');
    } finally {
      this.guardando = false;
      this.cdr.markForCheck();
    }
  }

  cancelarFormulario(): void {
    this.mostrarFormulario = false;
    this.productoEditar = null;
    this.mensajeError = '';
  }

  private async cargarDatos(): Promise<void> {
    this.cargando = true;
    this.mensajeError = '';
    this.cdr.markForCheck();
    try {
      this.categorias = await firstValueFrom(this.servicio.listarCategorias());
      await this.cargarProductos();
      const sucursalId = Number(localStorage.getItem('sucursalId')) ||
        Number(this.usuarioSucursalId());
      if (sucursalId > 0) {
        const inventario = await firstValueFrom(this.servicio.listarInventario(sucursalId));
        const existencias = new Map(inventario.map((item) => [item.producto_id, item.stock]));
        this.productos = this.productos.map((producto) => ({
          ...producto,
          stock: existencias.get(producto.id) ?? 0,
        }));
      }
    } catch (error: unknown) {
      this.mensajeError = this.mensajeDe(error, 'No se pudieron cargar los productos.');
    } finally {
      this.cargando = false;
      this.cdr.markForCheck();
    }
  }

  private async cargarProductos(): Promise<void> {
    const productos = await firstValueFrom(this.servicio.listar('', true));
    this.productos = productos.map((producto) => this.aFila(producto));
  }

  private aFila(producto: ProductoApi): ProductoFila {
    const categoria = this.categorias.find((item) => item.id === producto.categoria_id);
    const precio = Number(producto.precio_venta) || 0;
    return {
      id: producto.id,
      categoriaId: producto.categoria_id,
      precioNumerico: precio,
      activo: producto.activo,
      codigo: producto.codigo,
      nombre: producto.nombre,
      categoria: categoria?.nombre ?? `Categoría ${producto.categoria_id}`,
      descripcion: producto.descripcion ?? '',
      stock: '—',
      precio: `$${precio.toFixed(2)}`,
      estado: producto.activo ? 'Activo' : 'Inactivo',
    };
  }

  private usuarioSucursalId(): number | null {
    try {
      const usuario = JSON.parse(localStorage.getItem('usuario') ?? 'null');
      return typeof usuario?.sucursal_id === 'number' ? usuario.sucursal_id : null;
    } catch {
      return null;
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
