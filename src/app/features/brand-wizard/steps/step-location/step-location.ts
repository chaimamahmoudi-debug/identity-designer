import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BrandWizardService } from '../../../../brand-wizard/services/brand-wizard.service';
import { DropdownComponent, DropdownOption } from '../../../../components/shared';
// Ensure the path to your i18n service is correct
import { BrandI18nService } from '../../../../core/services/brand-i18n.service'; 

@Component({
  selector: 'app-step-location',
  standalone: true,
  imports: [CommonModule, FormsModule, DropdownComponent],
  templateUrl: './step-location.html',
  styleUrls: ['./step-location.scss']
})
export class StepLocationComponent {
  protected wizard = inject(BrandWizardService);
  protected i18n = inject(BrandI18nService);

  protected locationOptions = computed<DropdownOption[]>(() =>
    this.wizard.locations.map(loc => ({ value: loc, label: loc }))
  );

  protected onLocationChange(value: string) {
    this.wizard.location.set(value);
  }
}