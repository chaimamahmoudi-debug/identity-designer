import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    // The Layout component wraps the entire public area (Header/Footer if shared)
    loadComponent: () =>
      import('./layouts/public/public-layout.component').then(
        (m) => m.PublicLayoutComponent
      ),
    children: [
      {
        /**
         * The Root Path ('')
         * This displays the LandingStepComponent. When the user clicks "Start",
         * your logic should navigate them to '/brand-wizard'.
         */
        path: '',
        loadComponent: () =>
          import('./features/brand-wizard/steps/landing-step/landing-step').then(
            (m) => m.LandingStepComponent
          ),
        title: 'Identity Designer - Create Your Brand Identity',
      },
      {
        /**
         * The Wizard Path ('brand-wizard')
         * This loads the WizardShell which contains the @switch logic
         * to rotate between Location, Type, Audience, and Feel steps.
         */
        path: 'brand-wizard',
        loadComponent: () =>
          import('./features/brand-wizard/shell/wizard-shell/wizard-shell').then(
            (m) => m.WizardShell
          ),
        title: 'Brand Builder - Craft Your Signature Brand',
      }
    ],
  },
  {
    /**
     * Wildcard Route
     * Redirects any unknown URLs back to the landing page.
     */
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];