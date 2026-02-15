import { Injectable, signal, computed } from '@angular/core';

export type Step = 'landing' | 'location' | 'type' | 'audience' | 'feel' | 'loading' | 'result';

@Injectable({ providedIn: 'root' })
export class BrandWizardService {
  // Navigation State
  currentStep = signal<Step>('landing');
  
  // --- Form State Signals ---
  businessName = signal('');
  location = signal('');
  accommodationType = signal('');
  // Audience is a multi-select, so we use an array signal
  audience = signal<string[]>([]);
  brandFeel = signal('');

  // --- Static Data ---
  readonly locations = ['Red Sea', 'AlUla', 'NEOM area', 'Taif', 'Jeddah', 'Riyadh', 'Dammam'];
  
  readonly accommodationTypes = [
    'Hotels', 'Serviced Apartments', 'Camps', 'Hostels', 
    'Apartment Hotels', 'Resorts', 'Hotel Villa', 'Unique Hotels'
  ];

  readonly audienceOptions = [
    'Families', 'Honeymooners', 'Luxury shoppers', 'Business travelers',
    'Backpackers', 'Digital nomads', 'Wellness seekers', 'Eco-Travelers'
  ];
brandFeelOptions = [
  { name: 'Bohemian', img: 'assets/images/landing-section/botanical.png' },
  { name: 'Industrial', img: 'assets/images/landing-section/cottage.png' },
  { name: 'Chic', img: 'assets/images/landing-section/boutique.png' },
  { name: 'Coastal', img: 'assets/images/landing-section/beatch-house.png' }, // Note the spelling 'beatch' from your folder
  { name: 'Modern', img: 'assets/images/landing-section/oasis.png' }
];

  private readonly order: Step[] = ['landing', 'location', 'type', 'audience', 'feel', 'loading', 'result'];

  // --- Computed State ---
  // Add these mock results to your service
generatedBrand = signal({
  name: 'Azure',
  tags: ['Resort', 'Red Sea', 'Honeymooners', 'Wellness Seekers', 'Quiet Luxury'],
  description: '"Azure represents the pinnacle of regenerative luxury, blending eco-futuristic architecture with the untouched natural beauty of the Red Sea archipelago. The identity utilizes organic bio-mimicry curves and a soothing aquatic palette to create a sanctuary that appeals to both wellness seekers and families."',
  colors: ['#006D77', '#4DD4E0', '#FFAB91'],
  logoLetter: 'B'
});
  /**
   * Progress logic based on Figma (1/4 to 4/4)
   * location = 25%, type = 50%, audience = 75%, feel = 100%
   */
  progress = computed(() => {
    const questionSteps: Step[] = ['location', 'type', 'audience', 'feel'];
    const index = questionSteps.indexOf(this.currentStep());
    if (index === -1) return 0;
    return ((index + 1) / questionSteps.length) * 100;
  });

  // --- Actions ---

  next() {
    const i = this.order.indexOf(this.currentStep());
    if (i < this.order.length - 1) {
      this.currentStep.set(this.order[i + 1]);
    }
  }

  back() {
    const i = this.order.indexOf(this.currentStep());
    if (i > 0) {
      this.currentStep.set(this.order[i - 1]);
    }
  }
  

  /**
   * Specifically for multi-select logic in the Audience step
   */
  toggleAudience(option: string) {
    this.audience.update(current => 
      current.includes(option) 
        ? current.filter(item => item !== option) 
        : [...current, option]
    );
  }

  reset() {
    this.businessName.set('');
    this.location.set('');
    this.accommodationType.set('');
    this.audience.set([]);
    this.brandFeel.set('');
    this.currentStep.set('landing');
  }
}