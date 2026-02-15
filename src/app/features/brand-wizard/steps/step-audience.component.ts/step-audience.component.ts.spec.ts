import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepAudienceComponentTs } from './step-audience.component.ts';

describe('StepAudienceComponentTs', () => {
  let component: StepAudienceComponentTs;
  let fixture: ComponentFixture<StepAudienceComponentTs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepAudienceComponentTs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StepAudienceComponentTs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
