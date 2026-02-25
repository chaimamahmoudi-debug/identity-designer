// src/app/features/brand-wizard/steps/landing-step/landing-step.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BrandWizardService } from '../../../../brand-wizard/services/brand-wizard.service';
import { BrandI18nService } from '../../../../core/services/brand-i18n.service';

@Component({
  selector: 'app-landing-step',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './landing-step.html',
})
export class LandingStepComponent {
  private readonly router = inject(Router);
  readonly wizard = inject(BrandWizardService);
  // Ensure this is public so the template can see it
  public readonly i18n = inject(BrandI18nService); 

  start() {
    const name = this.wizard.businessName();
    if (name && name.trim()) {
      this.wizard.currentStep.set('location');
      this.router.navigate(['/brand-wizard']);
    }
  }
}