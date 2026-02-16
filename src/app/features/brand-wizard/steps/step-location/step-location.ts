import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BrandWizardService } from '../../../../brand-wizard/services/brand-wizard.service';
import { DropdownComponent, DropdownOption } from '../../../../components/shared/dropdown/dropdown.component';

@Component({
  selector: 'app-step-location',
  standalone: true,
  imports: [CommonModule, FormsModule, DropdownComponent],
  templateUrl: './step-location.html',
  styleUrls: ['./step-location.scss']
})
export class StepLocationComponent {
  wizard = inject(BrandWizardService);

  locationOptions = computed<DropdownOption[]>(() => 
    this.wizard.locations.map(loc => ({
      value: loc,
      label: loc
    }))
  );

  onLocationChange(value: string) {
    this.wizard.location.set(value);
  }
}