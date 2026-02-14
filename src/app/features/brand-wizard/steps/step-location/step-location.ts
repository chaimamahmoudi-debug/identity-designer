import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BrandWizardService } from '../../../../brand-wizard/services/brand-wizard.service';

@Component({
  selector: 'app-step-location',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './step-location.html',
  styleUrls: ['./step-location.scss']
})
export class StepLocationComponent {
  wizard = inject(BrandWizardService);
}