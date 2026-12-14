import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductosBajoInventarioComponent } from './productos-bajo-inventario.component';

describe('ProductosBajoInventarioComponent', () => {
  let component: ProductosBajoInventarioComponent;
  let fixture: ComponentFixture<ProductosBajoInventarioComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductosBajoInventarioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
