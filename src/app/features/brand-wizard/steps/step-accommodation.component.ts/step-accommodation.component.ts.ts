import { Component, inject, computed } from '@angular/core';
import { BrandWizardService } from '../../../../brand-wizard/services/brand-wizard.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DropdownComponent, DropdownOption } from '../../../../components/shared/dropdown/dropdown.component';

@Component({
  selector: 'app-step-accommodation',
  imports: [CommonModule, FormsModule, DropdownComponent],
  templateUrl: './step-accommodation.component.ts.html',
  styleUrl: './step-accommodation.component.ts.scss'
})
export class StepAccommodationComponent {
  wizard = inject(BrandWizardService);

  accommodationOptions = computed<DropdownOption[]>(() => 
    this.wizard.accommodationTypes.map(type => ({
      value: type,
      label: type
    }))
  );

  onTypeChange(value: string) {
    this.wizard.accommodationType.set(value);
  }
}