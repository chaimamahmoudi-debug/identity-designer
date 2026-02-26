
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
  activeTab = signal<string>('Welcome Message');
  setTab(tabName: string) { this.activeTab.set(tabName); }

  get brand() { return this.wizard.brandIdentity(); }
  get loading() { return this.wizard.loading(); }
  get error() { return this.wizard.error(); }
}
