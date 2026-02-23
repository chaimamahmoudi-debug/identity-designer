import { Injectable, signal, computed, effect, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class BrandI18nService {
  private http = inject(HttpClient);
  currentLang = signal<'en' | 'ar'>('en');
  dir = computed(() => this.currentLang() === 'ar' ? 'rtl' : 'ltr');
  private translations = signal<any>({});
  isLoaded = signal(false);

  constructor() {
    effect(async () => {
      const lang = this.currentLang();
      try {
        const data = await firstValueFrom(
          this.http.get(`assets/i18n/${lang}.json`)
        );
        this.translations.set(data);
        this.isLoaded.set(true);
        document.documentElement.lang = lang;
        document.documentElement.dir = this.dir();
      } catch (error) {
        console.error('Could not load translations', error);
      }
    });
  }

  t(key: string): string {
    const keys = key.split('.');
    let result = this.translations();
    if (!result || Object.keys(result).length === 0) return '';
    for (const k of keys) {
      if (result && result[k]) {
        result = result[k];
      } else {
        return key;
      }
    }
    return result;
  }

  toggleLanguage() {
    this.currentLang.update(l => l === 'en' ? 'ar' : 'en');
  }
}
