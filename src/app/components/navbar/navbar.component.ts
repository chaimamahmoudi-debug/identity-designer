import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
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
  userAvatar = 'https://i.ibb.co/vzPRm9S/saud.png'; 
}