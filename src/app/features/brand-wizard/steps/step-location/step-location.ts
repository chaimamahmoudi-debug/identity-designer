
import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BrandWizardService } from '../../../../brand-wizard/services/brand-wizard.service';
import { DropdownComponent, DropdownOption } from '../../../../components/shared';
import { I18nService } from '../../../../core/services/i18n.service';

@Component({
  selector: 'app-step-location',
  standalone: true,
  imports: [CommonModule, FormsModule, DropdownComponent],
  templateUrl: './step-location.html',
  styleUrls: ['./step-location.scss']
})
export class StepLocationComponent {
  protected wizard = inject(BrandWizardService);
  protected i18n = inject(I18nService);



  // Expose direction for RTL logic (mirrors layout automatically)
  protected dir = this.i18n.direction;

  protected locationOptions = computed<DropdownOption[]>(() =>
    this.wizard.locations.map(loc => ({ value: loc, label: loc }))
  );

  protected onLocationChange(value: string) {
    this.wizard.location.set(value);
  }
}