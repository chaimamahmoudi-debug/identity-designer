import { Component, inject, signal } from '@angular/core';
import { BrandWizardService } from '../../../../brand-wizard/services/brand-wizard.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-step-audience',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './step-audience.component.ts.html',
  styleUrl: './step-audience.component.ts.scss'
})
export class StepAudienceComponent {
  wizard = inject(BrandWizardService);
  customAudience = signal('');

  addCustomAudience() {
    const value = this.customAudience().trim();
    if (value && !this.wizard.audience().includes(value)) {
      this.wizard.toggleAudience(value);
      this.customAudience.set('');
    }
  }

  isSelectionValid(): boolean {
    // UPDATED: Button enables if there are chips OR if there is text in the input
    return this.wizard.audience().length > 0 || this.customAudience().trim().length > 0;
  }
}