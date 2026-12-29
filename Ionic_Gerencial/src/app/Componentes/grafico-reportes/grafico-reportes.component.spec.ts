import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GraficoReportesComponent } from './grafico-reportes.component';

describe('GraficoReportesComponent', () => {
  let component: GraficoReportesComponent;
  let fixture: ComponentFixture<GraficoReportesComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(GraficoReportesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
