import { Component, inject } from '@angular/core';
import { BrandWizardService } from '../../../../brand-wizard/services/brand-wizard.service';
import { StepAccommodationComponent } from '../../steps/step-accommodation.component.ts/step-accommodation.component.ts';
import { LandingStepComponent } from '../../steps/landing-step/landing-step';
import { StepLocationComponent } from '../../steps/step-location/step-location';
import { CommonModule } from '@angular/common';
import { StepAudienceComponent } from '../../steps/step-audience.component.ts/step-audience.component.ts';
import { StepFeelComponent } from '../../steps/step-feel.component.ts/step-feel.component.ts';
import { StepLoadingComponent } from '../../steps/step-loading.component.ts/step-loading.component.ts';
import { StepResultComponent } from '../../steps/step-result.component.html/step-result.component.html';
import { BrandI18nService } from '../../../../core/services/brand-i18n.service';

@Component({
  selector: 'app-wizard-shell',
  standalone: true,
  imports: [
    CommonModule,
    LandingStepComponent,
    StepLocationComponent,
    StepAccommodationComponent,
    StepAudienceComponent,
    StepFeelComponent,
    StepLoadingComponent,
    StepResultComponent
  ],
  templateUrl: './wizard-shell.html',
  styleUrl: './wizard-shell.scss'
})
export class WizardShell {
  wizard = inject(BrandWizardService);
  public readonly i18n = inject(BrandI18nService);
}