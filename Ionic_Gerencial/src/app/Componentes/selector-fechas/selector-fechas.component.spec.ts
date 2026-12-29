import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectorFechasComponent } from './selector-fechas.component';

describe('SelectorFechasComponent', () => {
  let component: SelectorFechasComponent;
  let fixture: ComponentFixture<SelectorFechasComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SelectorFechasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
