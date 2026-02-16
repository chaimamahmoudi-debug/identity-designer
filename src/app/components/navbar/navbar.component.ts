import { Component, ChangeDetectionStrategy, inject, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  protected readonly i18n = inject(I18nService);
  userName = 'Saud Al Qahtani';
  // Use the actual image path from your assets
  isScrolled = signal(false);

  @HostListener('window:scroll', [])
  onWindowScroll() {
    // Becomes solid after scrolling 20px
    this.isScrolled.set(window.scrollY > 20);
  }
}