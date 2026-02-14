import { Component, inject } from '@angular/core';
import { BrandWizardService } from '../../../../brand-wizard/services/brand-wizard.service';
import { NavbarComponent } from "../../../../components/navbar/navbar.component";
import { StepAccommodationComponent } from '../../steps/step-accommodation.component.ts/step-accommodation.component.ts';
import { LandingStepComponent } from '../../steps/landing-step/landing-step';
import { StepLocationComponent } from '../../steps/step-location/step-location';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-wizard-shell',
  standalone: true,
 imports: [
    CommonModule,
    NavbarComponent,
    LandingStepComponent,
    StepLocationComponent,
    StepAccommodationComponent
  ],
  templateUrl: './wizard-shell.html',
  styleUrl: './wizard-shell.scss'
})
export class WizardShell {
  wizard = inject(BrandWizardService);
}