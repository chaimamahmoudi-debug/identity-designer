import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepAccommodationComponentTs } from './step-accommodation.component.ts';

describe('StepAccommodationComponentTs', () => {
  let component: StepAccommodationComponentTs;
  let fixture: ComponentFixture<StepAccommodationComponentTs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepAccommodationComponentTs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StepAccommodationComponentTs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
