import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router'; // CRITICAL: This was missing
import { BrandWizardService } from '../../../../brand-wizard/services/brand-wizard.service';

@Component({
  selector: 'app-landing-step',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './landing-step.html',
})
export class LandingStepComponent {
  // Use the Router type to tell TypeScript what this object can do
  private readonly router = inject(Router); 
  readonly wizard = inject(BrandWizardService);

  start() {
    const name = this.wizard.businessName();
    
    if (name && name.trim()) {
      console.log('Starting identity for:', name);
      
      // 1. Update state to the first question
      this.wizard.currentStep.set('location'); 
      
      // 2. Perform the navigation to the shell
      this.router.navigate(['/brand-wizard']); 
    }
  }
  
}