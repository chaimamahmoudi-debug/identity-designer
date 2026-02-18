import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layouts/public/public-layout.component')
        .then(m => m.PublicLayoutComponent),
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
          import('./features/brand-wizard/steps/landing-step/landing-step')
            .then(m => m.LandingStepComponent),
        title: 'Identity Designer - Create Your Brand Identity',
      },
      {
        path: 'brand-wizard',
        loadComponent: () =>
          import('./features/brand-wizard/shell/wizard-shell/wizard-shell')
            .then(m => m.WizardShell),
        title: 'Brand Builder - Craft Your Signature Brand',
      }
    ],
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];
