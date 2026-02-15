import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepLoadingComponentTs } from './step-loading.component.ts';

describe('StepLoadingComponentTs', () => {
  let component: StepLoadingComponentTs;
  let fixture: ComponentFixture<StepLoadingComponentTs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepLoadingComponentTs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StepLoadingComponentTs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
