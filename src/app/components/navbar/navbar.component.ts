import { Component, ChangeDetectionStrategy, inject, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BrandI18nService } from '../../core/services/brand-i18n.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  protected readonly i18n = inject(BrandI18nService);
  userName = 'Saud Al Qahtani';
  isScrolled = signal(false);

  toggleLanguage() {
    this.i18n.toggleLanguage();
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    // Becomes solid after scrolling 20px
    this.isScrolled.set(window.scrollY > 20);
  }
}