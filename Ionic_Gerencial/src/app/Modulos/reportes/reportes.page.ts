
import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonIcon
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import { firstValueFrom } from 'rxjs';
import { OperacionesService } from '../../Servicios/operaciones.service';
import {
  barChartOutline,
  cashOutline,
  cartOutline,
  peopleOutline,
  trendingUpOutline,
  businessOutline,
  downloadOutline,
  calendarOutline
} from 'ionicons/icons';

import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

import {
  TarjetaEstadisticaComponent
} from '../../Componentes/tarjeta-estadistica/tarjeta-estadistica.component';

import {
  SelectorFechasComponent,
  FiltroFechas
} from '../../Componentes/selector-fechas/selector-fechas.component';

import {
  GraficoReportesComponent,
  DatoGrafico
} from '../../Componentes/grafico-reportes/grafico-reportes.component';

interface RegistroReporte {
  fecha: string;
  sucursal: string;
  cliente: string;
  total: number;
  productos: {
    nombre: string;
    cantidad: number;
  }[];
}

@Component({
  selector: 'app-reportes',
  templateUrl: './reportes.page.html',
  styleUrls: ['./reportes.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonIcon,
    TarjetaEstadisticaComponent,
    SelectorFechasComponent,
    GraficoReportesComponent
  ]
})
export class ReportesPage {

  filtroActual: FiltroFechas = {
    fechaInicio: '',
    fechaFin: ''
  };

  registros: RegistroReporte[] = [];
  cargando = false;
  error = '';

  constructor(private readonly operaciones: OperacionesService, private readonly cdr: ChangeDetectorRef) {
    addIcons({
      barChartOutline,
      cashOutline,
      cartOutline,
      peopleOutline,
      trendingUpOutline,
      businessOutline,
      downloadOutline,
      calendarOutline
    });
  }

  ionViewWillEnter(): void { void this.cargar(); }

  private async cargar(): Promise<void> {
    this.cargando = true;
    this.error = '';
    this.cdr.markForCheck();
    try {
      const ventas = await firstValueFrom(this.operaciones.ventas());
      this.registros = ventas.filter((venta) => venta.estado !== 'anulado').map((venta) => ({
        fecha: venta.created_at.slice(0, 10),
        sucursal: venta.sucursal?.nombre ?? 'Sin sucursal',
        cliente: venta.cliente?.nombre ?? 'Consumidor final',
        total: Number(venta.total) || 0,
        productos: (venta.detalles ?? []).map((detalle) => ({
          nombre: detalle.producto?.nombre ?? `Producto #${detalle.producto_id}`,
          cantidad: Number(detalle.cantidad) || 0,
        })),
      }));
    } catch (e: unknown) {
      this.error = e instanceof HttpErrorResponse
        ? (e.status === 0 ? 'No se pudo conectar con la API.' : e.error?.error || 'No se pudieron cargar los reportes.')
        : 'No se pudieron cargar los reportes.';
    } finally {
      this.cargando = false;
      this.cdr.markForCheck();
    }
  }

  // REGISTROS FILTRADOS
  get registrosFiltrados(): RegistroReporte[] {
    return this.registros.filter(registro => {
      const desde = this.filtroActual.fechaInicio;
      const hasta = this.filtroActual.fechaFin;

      if (desde && registro.fecha < desde) return false;
      if (hasta && registro.fecha > hasta) return false;

      return true;
    });
  }

  get totalVentas(): number {
    return this.registrosFiltrados.length;
  }

  get ingresosTotales(): number {
    return this.registrosFiltrados.reduce(
      (total, registro) => total + registro.total,
      0
    );
  }

  get totalClientes(): number {
    return new Set(
      this.registrosFiltrados.map(registro => registro.cliente)
    ).size;
  }

  get sucursalesIncluidas(): string {
    const nombres = [...new Set(this.registrosFiltrados.map((registro) => registro.sucursal))];
    return nombres.length ? nombres.join(', ') : 'Sin ventas en el período';
  }

  get crecimientoVentas(): number {
    if (!this.filtroActual.fechaInicio || !this.filtroActual.fechaFin) return 0;
    const dias = Math.round((new Date(`${this.filtroActual.fechaFin}T00:00:00`).getTime() - new Date(`${this.filtroActual.fechaInicio}T00:00:00`).getTime()) / 86400000) + 1;
    const inicioAnterior = new Date(`${this.filtroActual.fechaInicio}T00:00:00`);
    inicioAnterior.setDate(inicioAnterior.getDate() - dias);
    const finAnterior = new Date(`${this.filtroActual.fechaInicio}T00:00:00`);
    finAnterior.setDate(finAnterior.getDate() - 1);
    const iso = (d: Date) => d.toISOString().slice(0, 10);
    const ventasAnteriores = this.registros.filter((r) => r.fecha >= iso(inicioAnterior) && r.fecha <= iso(finAnterior)).length;
    return ventasAnteriores ? ((this.totalVentas - ventasAnteriores) / ventasAnteriores) * 100 : (this.totalVentas ? 100 : 0);
  }

  get ventasPorSucursal(): DatoGrafico[] {
    const porSucursal = new Map<string, number>();
    this.registrosFiltrados.forEach((registro) => porSucursal.set(registro.sucursal, (porSucursal.get(registro.sucursal) ?? 0) + 1));
    return [...porSucursal.entries()].map(([etiqueta, valor]) => ({ etiqueta, valor }));
  }

  get ingresosPorMes(): DatoGrafico[] {
    const meses = [
      'Enero', 'Febrero', 'Marzo', 'Abril',
      'Mayo', 'Junio', 'Julio', 'Agosto',
      'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];

    return meses.map((mes, indice) => {
      const valor = this.registrosFiltrados
        .filter(registro =>
          new Date(registro.fecha + 'T00:00:00').getMonth() === indice
        )
        .reduce((total, registro) => total + registro.total, 0);

      return { etiqueta: mes, valor };
    }).filter(dato => dato.valor > 0);
  }

  get productosMasVendidos(): DatoGrafico[] {
    const productos = new Map<string, number>();

    this.registrosFiltrados.forEach(registro => {
      registro.productos.forEach(producto => {
        const cantidadActual = productos.get(producto.nombre) || 0;

        productos.set(
          producto.nombre,
          cantidadActual + producto.cantidad
        );
      });
    });

    return Array.from(productos.entries())
      .map(([etiqueta, valor]) => ({ etiqueta, valor }))
      .sort((a, b) => b.valor - a.valor)
      .slice(0, 5);
  }

  aplicarFiltro(filtro: FiltroFechas): void {
    this.filtroActual = { ...filtro };
  }

  limpiarFiltro(): void {
    this.filtroActual = {
      fechaInicio: '',
      fechaFin: ''
    };
  }

  // CARGAR LOGO DE LA EMPRESA
  private cargarLogo(): Promise<string | null> {
    return new Promise(resolve => {
      const imagen = new Image();

      imagen.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = imagen.naturalWidth;
        canvas.height = imagen.naturalHeight;

        const contexto = canvas.getContext('2d');

        if (!contexto) {
          resolve(null);
          return;
        }

        contexto.drawImage(imagen, 0, 0);

        resolve(canvas.toDataURL('image/png'));
      };

      imagen.onerror = () => resolve(null);

      imagen.src = 'assets/images/logo-ferrearmijos.png';
    });
  }

  // DESCARGAR REPORTE PDF
  async imprimirReporte(): Promise<void> {
    const doc = new jsPDF('p', 'mm', 'a4');

    const ancho = doc.internal.pageSize.getWidth();
    const alto = doc.internal.pageSize.getHeight();

    const verde = [31, 111, 69] as [number, number, number];
    const gris = [90, 100, 95] as [number, number, number];

    const logo = await this.cargarLogo();

    // MEMBRETE
    doc.setFillColor(31, 111, 69);
    doc.rect(0, 0, ancho, 36, 'F');

    if (logo) {
  const propiedades = doc.getImageProperties(logo);

  // Espacio máximo reservado para el logo
  const anchoMaximo = 42;
  const altoMaximo = 31;

  // Mantener las proporciones originales
  const escala = Math.min(
    anchoMaximo / propiedades.width,
    altoMaximo / propiedades.height
  );

  const anchoLogo = propiedades.width * escala;
  const altoLogo = propiedades.height * escala;

  // Centrar el logo en su espacio
  const posicionX = 17 + (anchoMaximo - anchoLogo) / 2;
  const posicionY = 2 + (altoMaximo - altoLogo) / 2;

  doc.addImage(
    logo,
    'PNG',
    posicionX,
    posicionY,
    anchoLogo,
    altoLogo
  );
}

    doc.setTextColor(250, 250, 250);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    const inicioTexto = logo ? 72 : 14;

doc.text('FERREARMIJOS', inicioTexto, 15);

doc.text(
  'DISTRIBUIDORA DE MATERIALES Y FERRETERÍA',
  inicioTexto,
  22
);

doc.text(
  'REPORTE ADMINISTRATIVO DE VENTAS',
  inicioTexto,
  28
);
    // TÍTULO
    doc.setTextColor(31, 111, 69);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text('REPORTE GENERAL', 14, 48);

    doc.setTextColor(...gris);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);

    const fechaGeneracion = new Date().toLocaleString('es-EC');

    doc.text(`Fecha de generación: ${fechaGeneracion}`, 14, 55);

    const periodo = this.filtroActual.fechaInicio || this.filtroActual.fechaFin
      ? `${this.formatearFecha(this.filtroActual.fechaInicio || 'Inicio')} - ${this.formatearFecha(this.filtroActual.fechaFin || 'Actualidad')}`
      : 'Todos los registros';

    doc.text(`Periodo consultado: ${periodo}`, 14, 61);

    // TARJETAS RESUMEN
    const tarjetas = [
      { titulo: 'VENTAS', valor: String(this.totalVentas) },
      { titulo: 'INGRESOS', valor: `$${this.ingresosTotales.toFixed(2)}` },
      { titulo: 'CLIENTES', valor: String(this.totalClientes) }
    ];

    const espacio = 4;
    const tarjetaAncho = (ancho - 28 - espacio * 2) / 3;

    tarjetas.forEach((tarjeta, indice) => {
      const x = 14 + indice * (tarjetaAncho + espacio);

      doc.setFillColor(240, 247, 242);
      doc.roundedRect(x, 68, tarjetaAncho, 23, 2, 2, 'F');

      doc.setTextColor(...verde);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.text(tarjeta.titulo, x + 5, 76);

      doc.setFontSize(13);
      doc.text(tarjeta.valor, x + 5, 85);
    });

    // DETALLE DE VENTAS
    doc.setTextColor(...verde);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('DETALLE DE VENTAS', 14, 102);

    const filas = this.registrosFiltrados.map(registro => [
      this.formatearFecha(registro.fecha),
      registro.cliente,
      registro.sucursal,
      registro.productos.map(
        producto => `${producto.nombre} (${producto.cantidad})`
      ).join(', '),
      `$${registro.total.toFixed(2)}`
    ]);

    autoTable(doc, {
      startY: 108,
      head: [[
        'Fecha',
        'Cliente',
        'Sucursal',
        'Productos',
        'Total'
      ]],
      body: filas,
      theme: 'grid',
      margin: {
        left: 14,
        right: 14,
        bottom: 20
      },
      styles: {
        font: 'helvetica',
        fontSize: 8,
        cellPadding: 3,
        textColor: [55, 65, 60],
        lineColor: [220, 230, 223],
        lineWidth: 0.2
      },
      headStyles: {
        fillColor: verde,
        textColor: [255, 255, 255],
        fontStyle: 'bold'
      },
      alternateRowStyles: {
        fillColor: [246, 250, 247]
      },
      columnStyles: {
        0: { cellWidth: 25 },
        1: { cellWidth: 34 },
        2: { cellWidth: 23 },
        3: { cellWidth: 'auto' },
        4: { cellWidth: 25, halign: 'right' }
      },
      didDrawPage: () => {
        // LÍNEA INFERIOR
        doc.setDrawColor(31, 111, 69);
        doc.setLineWidth(0.5);
        doc.line(14, alto - 15, ancho - 14, alto - 15);
      }
    });

    // TOTAL GENERAL
    const posicionFinal = (doc as any).lastAutoTable.finalY + 10;

    if (posicionFinal + 15 > alto - 20) {
      doc.addPage();
    }

    const posicionTotal = posicionFinal + 10 > alto - 20
      ? 25
      : posicionFinal;

    doc.setFillColor(240, 247, 242);
    doc.roundedRect(14, posicionTotal - 6, ancho - 28, 16, 2, 2, 'F');

    doc.setTextColor(...verde);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);

    doc.text('TOTAL GENERAL DE INGRESOS:', 19, posicionTotal + 4);
    doc.text(
      `$${this.ingresosTotales.toFixed(2)}`,
      ancho - 19,
      posicionTotal + 4,
      { align: 'right' }
    );

    // PIE DE PÁGINA Y NUMERACIÓN
    const paginas = doc.getNumberOfPages();

    for (let pagina = 1; pagina <= paginas; pagina++) {
      doc.setPage(pagina);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(110, 120, 114);

      doc.text(
        'FERREARMIJOS | Reporte administrativo',
        14,
        alto - 9
      );

      doc.text(
        `Página ${pagina} de ${paginas}`,
        ancho - 14,
        alto - 9,
        { align: 'right' }
      );
    }

    // DESCARGA DIRECTA
    const nombreArchivo = `Reporte_FerreArmijos_${new Date()
      .toISOString()
      .slice(0, 10)}.pdf`;

    doc.save(nombreArchivo);
  }

  // FORMATO DE FECHAS
  formatearFecha(fecha: string): string {
    if (fecha === 'Inicio' || fecha === 'Actualidad') {
      return fecha;
    }

    if (!fecha) return 'Sin fecha';

    const [anio, mes, dia] = fecha.split('-');

    return `${dia}/${mes}/${anio}`;
  }

}
