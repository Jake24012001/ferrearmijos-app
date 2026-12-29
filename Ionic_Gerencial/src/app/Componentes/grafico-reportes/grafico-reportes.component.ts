
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface DatoGrafico {
  etiqueta: string;
  valor: number;
}

@Component({
  selector: 'app-grafico-reportes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './grafico-reportes.component.html',
  styleUrls: ['./grafico-reportes.component.scss']
})
export class GraficoReportesComponent {

  @Input() titulo: string = 'Ventas por período';
  @Input() subtitulo: string = 'Resumen de ventas';
  @Input() datos: DatoGrafico[] = [];
  @Input() sufijo: string = '';

  get valorMaximo(): number {
    return Math.max(...this.datos.map(d => d.valor), 0);
  }

  obtenerAltura(valor: number): number {
    if (this.valorMaximo <= 0 || valor <= 0) {
      return 0;
    }

    return (valor / this.valorMaximo) * 100;
  }

  formatearValor(valor: number): string {
    return `${valor.toLocaleString('es-EC')}${this.sufijo}`;
  }
}
