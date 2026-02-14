import { Component, inject } from '@angular/core';
import { BrandWizardService } from '../../../../brand-wizard/services/brand-wizard.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-step-accommodation',
  imports: [CommonModule, FormsModule],
  templateUrl: './step-accommodation.component.ts.html',
  styleUrl: './step-accommodation.component.ts.scss'
})
export class StepAccommodationComponent {
  wizard = inject(BrandWizardService);

  // Helper to handle typing issues with native select
  onTypeChange(value: string) {
    this.wizard.accommodationType.set(value);
  }
}