import { Injectable, signal, computed, inject } from '@angular/core';
import { BrandApiService } from '../../core/services/brand-api.service';
import { SessionRequest, BrandIdentityResponse } from '../../core/models/brand-api.interfaces';

export type Step = 'landing' | 'location' | 'type' | 'audience' | 'feel' | 'loading' | 'result';

@Injectable({ providedIn: 'root' })
export class BrandWizardService {
  // Navigation State
  currentStep = signal<Step>('landing');
  // Logo URL state
  logoUrl = signal<string | null>(null);
  
  // --- Form State Signals ---
  businessName = signal('');
  location = signal('');
  accommodationType = signal('');
  // Audience is a multi-select, so we use an array signal
  audience = signal<string[]>([]);
  brandFeel = signal('');

  // --- API State ---
  sessionId = signal<string | null>(null);
  brandIdentity = signal<BrandIdentityResponse | null>(null);
  loading = signal(false);
  error = signal<string | null>(null);

  private api = inject(BrandApiService);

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
  { name: 'Boho', img: 'assets/images/landing-section/botanical.png' }, // Change Bohemian to Boho
  { name: 'Industrial', img: 'assets/images/landing-section/cottage.png' },
  { name: 'Chic', img: 'assets/images/landing-section/boutique.png' }, // Ensure 'Chic' is mapped to 'Luxury' or 'Modern' if needed
  { name: 'Coastal', img: 'assets/images/landing-section/beatch-house.png' },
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

  /**
   * Call API to create a session and store result
   */
  submitToApi() {
    this.loading.set(true);
    this.error.set(null);
    const payload: SessionRequest = {
      name: this.businessName(),
      location: this.location(),
      rating: 'N/A', // or collect from form
      type: this.accommodationType() as any,
      audience: this.audience(),
      vibe: this.brandFeel() as any,
      language: 'en'
    };
    this.api.createSession(payload).subscribe({
      next: (res) => {
        this.sessionId.set(res.session_id);
        this.brandIdentity.set(res);
        this.currentStep.set('result');
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err?.detail || 'API error');
        this.loading.set(false);
      }
    });
  }

  /**
   * Regenerates only the color palette for the current session
   */
  regeneratePalette() {
    const sid = this.sessionId();
    if (!sid) return;

    this.loading.set(true);
    this.api.regenerateColors({ session_id: sid }).subscribe({
      next: (newColors) => {
        const currentIdentity = this.brandIdentity();
        if (currentIdentity) {
          this.brandIdentity.set({
            ...currentIdentity,
            brand_identity: {
              ...currentIdentity.brand_identity,
              color_palette: newColors
            }
          });
        }
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err?.detail || 'Failed to regenerate colors');
        this.loading.set(false);
      }
    });
  }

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
    this.sessionId.set(null);
    this.brandIdentity.set(null);
    this.logoUrl.set(null);
    this.loading.set(false);
    this.error.set(null);
    this.currentStep.set('landing');
  }

  /**
   * Generate logo and fetch the latest logo URL
   */
  createLogo() {
    const sid = this.sessionId();
    if (!sid) return;
    this.loading.set(true);
    this.api.generateLogo({ session_id: sid }).subscribe({
      next: () => {
        this.api.getSessionState(sid).subscribe({
          next: (state) => {
            const urls = state.history.logo_urls_history;
            if (urls && urls.length > 0) {
              this.logoUrl.set(urls[urls.length - 1]);
            }
            this.loading.set(false);
          },
          error: () => {
            this.loading.set(false);
          }
        });
      },
      error: (err) => {
        this.error.set(err?.detail || 'Logo generation failed');
        this.loading.set(false);
      }
    });
  }

  /**
   * Refine logo prompt with user instruction
   */
  refineLogo(instruction: string) {
    const sid = this.sessionId();
    if (!sid || !instruction) return;
    this.loading.set(true);
    this.api.refineLogoPrompt({ session_id: sid, instruction }).subscribe({
      next: (res) => {
        this.api.getSessionState(sid).subscribe({
          next: (state) => {
            const urls = state.history.logo_urls_history;
            if (urls && urls.length > 0) {
              this.logoUrl.set(urls[urls.length - 1]);
            }
            this.loading.set(false);
          },
          error: () => {
            this.loading.set(false);
          }
        });
      },
      error: (err) => {
        this.error.set(err?.detail || 'Logo refinement failed');
        this.loading.set(false);
      }
    });
  }
}