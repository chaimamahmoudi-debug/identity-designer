import { Injectable, signal, computed, effect, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Language = 'en' | 'ar';

export interface TranslationKeys {
  // Navigation
  nav_home: string;
  nav_about: string;
  nav_services: string;
  nav_contact: string;
  nav_start_journey: string;

  // Hero Section
  hero_title: string;
  hero_subtitle: string;
  hero_cta: string;
  hero_secondary_cta: string;

  // Identity Form
  form_title: string;
  form_subtitle: string;
  form_brand_name: string;
  form_brand_name_placeholder: string;
  form_industry: string;
  form_industry_placeholder: string;
  form_target_audience: string;
  form_target_audience_placeholder: string;
  form_brand_values: string;
  form_brand_values_placeholder: string;
  form_color_preference: string;
  form_color_preference_placeholder: string;
  form_submit: string;
  form_back: string;
  
  // Hospitality Form Fields
  form_facility_name: string;
  form_facility_name_placeholder: string;
  form_location: string;
  form_location_placeholder: string;
  form_accommodation_type: string;
  form_accommodation_type_placeholder: string;
  form_star_rating: string;
  form_star_rating_placeholder: string;
  form_desired_vibe: string;
  form_desired_vibe_placeholder: string;
  form_target_audience_hint: string;
  form_generate: string;
  
  // Accommodation Types
  accommodation_hotel: string;
  accommodation_hotel_desc: string;
  accommodation_resort: string;
  accommodation_resort_desc: string;
  accommodation_boutique: string;
  accommodation_boutique_desc: string;
  accommodation_villa: string;
  accommodation_villa_desc: string;
  accommodation_lodge: string;
  accommodation_lodge_desc: string;
  
  // Star Ratings
  rating_5_star: string;
  rating_4_star: string;
  rating_3_star: string;
  
  // Target Audience Tags
  tag_families: string;
  tag_honeymooners: string;
  tag_digital_nomads: string;
  tag_business: string;
  tag_wellness: string;
  tag_eco_travelers: string;
  tag_backpackers: string;
  tag_luxury_shoppers: string;
  
  // Vibe Options
  vibe_quiet_luxury: string;
  vibe_adventurous: string;
  vibe_family_friendly: string;
  vibe_romantic: string;
  vibe_wellness: string;
  vibe_cultural: string;

  // Results Page
  results_title: string;
  results_subtitle: string;
  results_download: string;
  results_regenerate: string;
  results_logo: string;
  results_colors: string;
  results_typography: string;
  results_mockups: string;

  // Footer
  footer_rights: string;
  footer_privacy: string;
  footer_terms: string;

  // Common
  common_loading: string;
  common_error: string;
  common_success: string;
}

const translations: Record<Language, TranslationKeys> = {
  en: {
    // Navigation
    nav_home: 'Home',
    nav_about: 'About',
    nav_services: 'Services',
    nav_contact: 'Contact',
    nav_start_journey: 'Start Your Journey',

    // Hero Section
    hero_title: 'Design Your Brand Identity',
    hero_subtitle: 'Create a unique and memorable brand identity with our AI-powered design tool. Transform your vision into a professional brand in minutes.',
    hero_cta: 'Start Your Identity Journey',
    hero_secondary_cta: 'Learn More',

    // Identity Form
    form_title: 'Start Your Identity Journey',
    form_subtitle: 'Enter details below to generate a comprehensive identity kit.',
    form_brand_name: 'Brand Name',
    form_brand_name_placeholder: 'Enter your brand name',
    form_industry: 'Industry',
    form_industry_placeholder: 'Select your industry',
    form_target_audience: 'Target Audience',
    form_target_audience_placeholder: 'e.g., Digital Nomads',
    form_brand_values: 'Brand Values',
    form_brand_values_placeholder: 'What values define your brand?',
    form_color_preference: 'Color Preference',
    form_color_preference_placeholder: 'Any color preferences?',
    form_submit: 'Generate My Identity',
    form_back: 'Back',
    
    // Hospitality Form Fields
    form_facility_name: 'Facility Name',
    form_facility_name_placeholder: 'e.g., Azure Retreat',
    form_location: 'Location',
    form_location_placeholder: 'e.g., AlUla',
    form_accommodation_type: 'Accommodation Type',
    form_accommodation_type_placeholder: 'Select accommodation type',
    form_star_rating: 'Star Rating',
    form_star_rating_placeholder: 'Select star rating',
    form_desired_vibe: 'Desired Vibe',
    form_desired_vibe_placeholder: 'Select desired vibe',
    form_target_audience_hint: 'Select from list or type and press Enter.',
    form_generate: 'Generate Brand Identity',
    
    // Accommodation Types
    accommodation_hotel: 'Hotel',
    accommodation_hotel_desc: 'An establishment providing classic lodging with full services.',
    accommodation_resort: 'Resort',
    accommodation_resort_desc: 'A destination offering leisure amenities and activities.',
    accommodation_boutique: 'Boutique Hotel',
    accommodation_boutique_desc: 'A small, stylish hotel with unique character.',
    accommodation_villa: 'Villa',
    accommodation_villa_desc: 'A private luxury residence with exclusive amenities.',
    accommodation_lodge: 'Lodge',
    accommodation_lodge_desc: 'A rustic retreat in natural surroundings.',
    
    // Star Ratings
    rating_5_star: '5-Star (Luxury)',
    rating_4_star: '4-Star (Premium)',
    rating_3_star: '3-Star (Standard)',
    
    // Target Audience Tags
    tag_families: 'Families with Kids',
    tag_honeymooners: 'Honeymooners',
    tag_digital_nomads: 'Digital Nomads',
    tag_business: 'Business Travelers',
    tag_wellness: 'Wellness Seekers',
    tag_eco_travelers: 'Eco-travelers',
    tag_backpackers: 'Backpackers',
    tag_luxury_shoppers: 'Luxury Shoppers',
    
    // Vibe Options
    vibe_quiet_luxury: 'Quiet Luxury',
    vibe_adventurous: 'Adventurous',
    vibe_family_friendly: 'Family Friendly',
    vibe_romantic: 'Romantic',
    vibe_wellness: 'Wellness & Relaxation',
    vibe_cultural: 'Cultural Immersion',

    // Results Page
    results_title: 'Your Brand Identity',
    results_subtitle: 'Here\'s your custom-designed brand identity package',
    results_download: 'Download Package',
    results_regenerate: 'Regenerate',
    results_logo: 'Logo Design',
    results_colors: 'Color Palette',
    results_typography: 'Typography',
    results_mockups: 'Brand Mockups',

    // Footer
    footer_rights: 'All rights reserved',
    footer_privacy: 'Privacy Policy',
    footer_terms: 'Terms of Service',

    // Common
    common_loading: 'Loading...',
    common_error: 'An error occurred',
    common_success: 'Success!',
  },
  ar: {
    // Navigation
    nav_home: 'الرئيسية',
    nav_about: 'من نحن',
    nav_services: 'الخدمات',
    nav_contact: 'اتصل بنا',
    nav_start_journey: 'ابدأ رحلتك',

    // Hero Section
    hero_title: 'صمم هوية علامتك التجارية',
    hero_subtitle: 'أنشئ هوية علامة تجارية فريدة ولا تُنسى باستخدام أداة التصميم المدعومة بالذكاء الاصطناعي. حوّل رؤيتك إلى علامة تجارية احترافية في دقائق.',
    hero_cta: 'ابدأ رحلة هويتك',
    hero_secondary_cta: 'اعرف المزيد',

    // Identity Form
    form_title: 'ابدأ رحلة هويتك',
    form_subtitle: 'أدخل التفاصيل أدناه لإنشاء حزمة هوية شاملة.',
    form_brand_name: 'اسم العلامة التجارية',
    form_brand_name_placeholder: 'أدخل اسم علامتك التجارية',
    form_industry: 'الصناعة',
    form_industry_placeholder: 'اختر صناعتك',
    form_target_audience: 'الجمهور المستهدف',
    form_target_audience_placeholder: 'مثال: الرحالة الرقميون',
    form_brand_values: 'قيم العلامة التجارية',
    form_brand_values_placeholder: 'ما القيم التي تحدد علامتك التجارية؟',
    form_color_preference: 'تفضيل الألوان',
    form_color_preference_placeholder: 'هل لديك تفضيلات لونية؟',
    form_submit: 'أنشئ هويتي',
    form_back: 'رجوع',
    
    // Hospitality Form Fields
    form_facility_name: 'اسم المنشأة',
    form_facility_name_placeholder: 'مثال: منتجع أزور',
    form_location: 'الموقع',
    form_location_placeholder: 'مثال: العلا',
    form_accommodation_type: 'نوع الإقامة',
    form_accommodation_type_placeholder: 'اختر نوع الإقامة',
    form_star_rating: 'تصنيف النجوم',
    form_star_rating_placeholder: 'اختر تصنيف النجوم',
    form_desired_vibe: 'الأجواء المرغوبة',
    form_desired_vibe_placeholder: 'اختر الأجواء المرغوبة',
    form_target_audience_hint: 'اختر من القائمة أو اكتب واضغط Enter.',
    form_generate: 'إنشاء هوية العلامة التجارية',
    
    // Accommodation Types
    accommodation_hotel: 'فندق',
    accommodation_hotel_desc: 'منشأة توفر إقامة كلاسيكية مع خدمات كاملة.',
    accommodation_resort: 'منتجع',
    accommodation_resort_desc: 'وجهة تقدم وسائل راحة وأنشطة ترفيهية.',
    accommodation_boutique: 'فندق بوتيك',
    accommodation_boutique_desc: 'فندق صغير وأنيق بطابع فريد.',
    accommodation_villa: 'فيلا',
    accommodation_villa_desc: 'إقامة فاخرة خاصة مع وسائل راحة حصرية.',
    accommodation_lodge: 'نزل',
    accommodation_lodge_desc: 'ملاذ ريفي في محيط طبيعي.',
    
    // Star Ratings
    rating_5_star: '5 نجوم (فاخر)',
    rating_4_star: '4 نجوم (ممتاز)',
    rating_3_star: '3 نجوم (قياسي)',
    
    // Target Audience Tags
    tag_families: 'العائلات مع الأطفال',
    tag_honeymooners: 'المتزوجون حديثاً',
    tag_digital_nomads: 'الرحالة الرقميون',
    tag_business: 'رجال الأعمال',
    tag_wellness: 'الباحثون عن العافية',
    tag_eco_travelers: 'المسافرون البيئيون',
    tag_backpackers: 'الرحالة',
    tag_luxury_shoppers: 'عشاق التسوق الفاخر',
    
    // Vibe Options
    vibe_quiet_luxury: 'الفخامة الهادئة',
    vibe_adventurous: 'المغامرة',
    vibe_family_friendly: 'مناسب للعائلات',
    vibe_romantic: 'رومانسي',
    vibe_wellness: 'العافية والاسترخاء',
    vibe_cultural: 'الانغماس الثقافي',

    // Results Page
    results_title: 'هوية علامتك التجارية',
    results_subtitle: 'إليك حزمة هوية علامتك التجارية المصممة خصيصاً',
    results_download: 'تحميل الحزمة',
    results_regenerate: 'إعادة التوليد',
    results_logo: 'تصميم الشعار',
    results_colors: 'لوحة الألوان',
    results_typography: 'الخطوط',
    results_mockups: 'نماذج العلامة التجارية',

    // Footer
    footer_rights: 'جميع الحقوق محفوظة',
    footer_privacy: 'سياسة الخصوصية',
    footer_terms: 'شروط الخدمة',

    // Common
    common_loading: 'جاري التحميل...',
    common_error: 'حدث خطأ',
    common_success: 'تم بنجاح!',
  },
};

@Injectable({
  providedIn: 'root',
})
export class I18nService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  // Signal to track the current language
  private readonly _language = signal<Language>(this.getInitialLanguage());

  // Computed signal for current direction
  readonly direction = computed(() => (this._language() === 'ar' ? 'rtl' : 'ltr'));

  // Computed signal for current translations
  readonly translations = computed(() => translations[this._language()]);

  // Expose current language as readonly
  readonly language = this._language.asReadonly();

  // Check if current language is RTL
  readonly isRtl = computed(() => this._language() === 'ar');

  constructor() {
    // Effect to update document attributes when language changes
    effect(() => {
      const lang = this._language();
      const dir = this.direction();

      if (this.isBrowser) {
        this.updateDocumentAttributes(lang, dir);
        this.persistLanguage(lang);
      }
    });
  }

  /**
   * Switch the current language
   */
  setLanguage(lang: Language): void {
    this._language.set(lang);
  }

  /**
   * Toggle between English and Arabic
   */
  toggleLanguage(): void {
    const newLang = this._language() === 'en' ? 'ar' : 'en';
    this._language.set(newLang);
  }

  /**
   * Get a specific translation key
   */
  translate(key: keyof TranslationKeys): string {
    return this.translations()[key];
  }

  /**
   * Get initial language from localStorage or browser preference
   */
  private getInitialLanguage(): Language {
    if (!this.isBrowser) {
      return 'en'; // Default for SSR
    }

    // Check localStorage first
    const stored = localStorage.getItem('identity-designer-lang') as Language | null;
    if (stored && (stored === 'en' || stored === 'ar')) {
      return stored;
    }

    // Check browser language
    const browserLang = navigator.language.toLowerCase();
    if (browserLang.startsWith('ar')) {
      return 'ar';
    }

    return 'en';
  }

  /**
   * Update HTML document attributes for RTL/LTR
   */
  private updateDocumentAttributes(lang: Language, dir: 'ltr' | 'rtl'): void {
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', dir);

    // Update body class for font styling
    document.body.classList.remove('font-sans', 'font-arabic');
    document.body.classList.add(lang === 'ar' ? 'font-arabic' : 'font-sans');
  }

  /**
   * Persist language preference to localStorage
   */
  private persistLanguage(lang: Language): void {
    localStorage.setItem('identity-designer-lang', lang);
  }
}
