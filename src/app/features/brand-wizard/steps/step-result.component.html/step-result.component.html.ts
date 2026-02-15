import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BrandWizardService } from '../../../../brand-wizard/services/brand-wizard.service';

@Component({
  selector: 'app-step-result',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './step-result.component.html.html',
  styleUrl: './step-result.component.html.scss'
})
export class StepResultComponent {
  wizard = inject(BrandWizardService);

  // Add this signal to manage the active tab
  activeTab = signal<string>('Welcome Message');

  // Helper to change tabs
  setTab(tabName: string) {
    this.activeTab.set(tabName);
  }
}
