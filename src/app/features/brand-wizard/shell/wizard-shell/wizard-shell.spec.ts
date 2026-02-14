import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WizardShell } from './wizard-shell';

describe('WizardShell', () => {
  let component: WizardShell;
  let fixture: ComponentFixture<WizardShell>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WizardShell]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WizardShell);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
