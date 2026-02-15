import { Component, inject } from '@angular/core';
import { BrandWizardService } from '../../../../brand-wizard/services/brand-wizard.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-step-feel', // Use a clean selector
  standalone: true,
  imports: [CommonModule],
  templateUrl: './step-feel.component.ts.html',
  styleUrl: './step-feel.component.ts.scss'})
export class StepFeelComponent {
  wizard = inject(BrandWizardService);

  generateIdentity() {
    this.wizard.currentStep.set('loading');
    setTimeout(() => this.wizard.currentStep.set('result'), 3000);
  }
}