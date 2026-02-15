import { Component, inject, OnInit } from '@angular/core';
import { BrandWizardService } from '../../../../brand-wizard/services/brand-wizard.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-step-loading',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './step-loading.component.ts.html',
  styleUrl: './step-loading.component.ts.scss'})
export class StepLoadingComponent implements OnInit {
  wizard = inject(BrandWizardService);

  // List of phrases to display
  loadingSteps = [
    { label: 'Analyzing your property', status: 'completed' },
    { label: 'Designing logo and color system', status: 'completed' },
    { label: 'Defining brand voice', status: 'loading' }
  ];

  ngOnInit(): void {
    // Automatically transition to results after 4 seconds
    setTimeout(() => {
      this.wizard.currentStep.set('result');
    }, 4000);
  }
}
