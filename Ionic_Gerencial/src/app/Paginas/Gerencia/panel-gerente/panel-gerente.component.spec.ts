import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PanelGerenteComponent } from './panel-gerente.component';

describe('PanelGerenteComponent', () => {
  let component: PanelGerenteComponent;
  let fixture: ComponentFixture<PanelGerenteComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PanelGerenteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
