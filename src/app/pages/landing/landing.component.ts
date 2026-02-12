import { Component, ChangeDetectionStrategy, ChangeDetectorRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { BehaviorSubject } from 'rxjs';

type Step = 'landing' | 'location' | 'type' | 'audience' | 'feel' | 'loading' | 'result';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingComponent implements OnDestroy {
  // Reactive state
  private stepSubject = new BehaviorSubject<Step>('landing');
  step$ = this.stepSubject.asObservable();
  private loadingTimeout?: any;

  // Form state
  businessName = '';
  location = '';
  accommodationType = '';
  audience: string[] = [];
  brandFeel = '';

  // Step options
  readonly locations = ['Riyadh', 'Jeddah', 'AlUla', 'Abha', 'Dammam'];
  readonly accommodationTypes = ['Hotel', 'Boutique', 'Resort', 'Guest House', 'Camp'];
  readonly audienceOptions = [
    'Families', 'Honeymooners', 'Luxury shoppers', 'Business travelers',
    'Backpackers', 'Digital nomads', 'Wellness seekers', 'Eco-Travelers'
  ];

  // Step order
  private readonly steps: Step[] = ['landing', 'location', 'type', 'audience', 'feel', 'loading', 'result'];

  constructor(private cdr: ChangeDetectorRef) {}

  get currentStep(): Step {
    return this.stepSubject.value;
  }

  setStep(step: Step) {
    this.stepSubject.next(step);
    this.cdr.markForCheck();
  }

  startIdentity() {
    if (this.businessName.trim()) {
      this.setStep('location');
    }
  }

  nextStep() {
    const idx = this.steps.indexOf(this.currentStep);
    if (idx < this.steps.length - 1) {
      this.setStep(this.steps[idx + 1]);
    }
  }

  backStep() {
    const idx = this.steps.indexOf(this.currentStep);
    if (idx > 0) {
      this.setStep(this.steps[idx - 1]);
    }
  }

  toggleAudience(aud: string) {
    if (this.audience.includes(aud)) {
      this.audience = this.audience.filter(a => a !== aud);
    } else {
      this.audience = [...this.audience, aud];
    }
    this.cdr.markForCheck();
  }

  selectBrandFeel(feel: string) {
    this.brandFeel = feel;
    this.cdr.markForCheck();
  }



  ngOnDestroy() {
    if (this.loadingTimeout) clearTimeout(this.loadingTimeout);
  }
  generateBrand() {
  this.setStep('loading'); // Shows the "✨" screen
  
  if (this.loadingTimeout) clearTimeout(this.loadingTimeout);

  this.loadingTimeout = setTimeout(() => {
    this.setStep('result'); // Automatically transitions to the dashboard
    this.cdr.markForCheck(); // CRITICAL: Forces Angular to re-render the view
    this.loadingTimeout = undefined;
  }, 2500); 
}

}
