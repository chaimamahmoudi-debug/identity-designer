import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { BrandI18nService } from '../../core/services/brand-i18n.service';

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  template: `
    <div class="flex flex-col h-screen w-full overflow-hidden bg-[#0D1117]"
         [attr.dir]="i18n.dir()" [attr.lang]="i18n.currentLang()">
      <app-navbar />
      <main class="flex-1 relative overflow-hidden">
        <router-outlet />
      </main>
      <app-footer />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PublicLayoutComponent {
  public readonly i18n = inject(BrandI18nService);
}