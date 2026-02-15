import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepFeelComponentTs } from './step-feel.component.ts';

describe('StepFeelComponentTs', () => {
  let component: StepFeelComponentTs;
  let fixture: ComponentFixture<StepFeelComponentTs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepFeelComponentTs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StepFeelComponentTs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
