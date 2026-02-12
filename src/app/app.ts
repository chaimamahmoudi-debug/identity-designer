
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PublicLayoutComponent } from './layouts/public/public-layout.component';
import { LandingComponent } from './pages/landing/landing.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('identity-designer-v1');
}
