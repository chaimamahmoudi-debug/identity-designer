import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepResultComponentHtml } from './step-result.component.html';

describe('StepResultComponentHtml', () => {
  let component: StepResultComponentHtml;
  let fixture: ComponentFixture<StepResultComponentHtml>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepResultComponentHtml]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StepResultComponentHtml);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
