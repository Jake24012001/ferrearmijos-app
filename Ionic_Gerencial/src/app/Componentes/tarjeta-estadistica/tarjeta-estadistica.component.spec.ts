import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TarjetaEstadisticaComponent } from './tarjeta-estadistica.component';

describe('TarjetaEstadisticaComponent', () => {
  let component: TarjetaEstadisticaComponent;
  let fixture: ComponentFixture<TarjetaEstadisticaComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TarjetaEstadisticaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
