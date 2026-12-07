import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SesionActivaComponent } from './sesion-activa.component';

describe('SesionActivaComponent', () => {
  let component: SesionActivaComponent;
  let fixture: ComponentFixture<SesionActivaComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SesionActivaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
