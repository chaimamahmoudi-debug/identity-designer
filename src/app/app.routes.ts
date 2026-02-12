
import { Routes } from '@angular/router';
import { PublicLayoutComponent } from './layouts/public/public-layout.component';
import { LandingComponent } from './pages/landing/landing.component';

export const routes: Routes = [
	{
		path: '',
		loadComponent: () =>
			import('./layouts/public/public-layout.component').then(
				(m) => m.PublicLayoutComponent
			),
		children: [
			{
				path: '',
				loadComponent: () =>
					import('./pages/landing/landing.component').then(
						(m) => m.LandingComponent
					),
				title: 'Identity Designer - Create Your Brand Identity',
			},
		],
	},
	{
		path: '**',
		redirectTo: '',
		pathMatch: 'full',
	},
];
