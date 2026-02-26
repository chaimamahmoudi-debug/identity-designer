// All API interfaces and enums for Brand Visual Identity Generator API


// --- Request Interfaces ---
export interface SessionRequest {
  name: string;
  location: string;
  rating?: string; // 1-5, only for hotels
  type: AccommodationType;
  audience: string[];
  vibe: VibeType;
  language?: 'en' | 'ar';
}

export interface RegenerateColorsRequest {
  session_id: string;
}

export interface RegenerateTypographyRequest {
  session_id: string;
}

export interface GenerateLogoRequest {
  session_id: string;
}

export interface RefineLogoPromptRequest {
  session_id: string;
  instruction: string;
}

export interface EditLogoRequest {
  session_id: string;
  message: string;
}

export interface GenerateStationeryVisualsRequest {
  session_id: string;
  items: string[];
}

export interface GenerateSingleStationeryVisualRequest {
  session_id: string;
}

// --- Response Interfaces ---

export interface BrandIdentityResponse {
  session_id: string;
  brand_identity: BrandIdentity;
  created_at: string;
}

export interface BrandIdentity {
  name: string;
  brand_summary: string;
  color_palette: ColorPalette[];
  typography: Typography;
  logo_generation_prompt: string;
  stationery: Stationery;
}

export interface ColorPalette {
  name: string;
  hex: string;
  type: 'Primary' | 'Secondary' | 'Accent';
}

export interface Typography {
  header_font: string;
  body_font: string;
  description: string;
}

export interface Stationery {
  invoice: InvoiceStationery;
  business_card: BusinessCardStationery;
  welcome_card: WelcomeCardStationery;
  letterhead: LetterheadStationery;
  registration_form: RegistrationFormStationery;
  email_signature: EmailSignatureStationery;
}

export interface InvoiceStationery {
  style: string;
  header_layout: string;
  footer_text: string;
}
export interface BusinessCardStationery {
  layout: string;
  tagline: string;
}
export interface WelcomeCardStationery {
  headline: string;
  body: string;
  signature: string;
}
export interface LetterheadStationery {
  design_style: string;
  header_alignment: string;
  footer_info: string;
}
export interface RegistrationFormStationery {
  headline: string;
  legal_disclaimer: string;
  layout: string;
}
export interface EmailSignatureStationery {
  layout: string;
  banner_text: string;
  cta_text: string;
  disclaimer: string;
}

export interface SessionStateResponse {
  session_id: string;
  brand_identity: BrandIdentity;
  history: SessionHistory;
  operation_count: number;
  created_at: string;
  last_updated: string;
}

export interface SessionHistory {
  color_history: ColorPalette[][];
  typography_history: Typography[];
  logo_prompts_history: string[];
  logo_urls_history: string[];
}

export interface RegenerateColorsResponse extends Array<ColorPalette> {}

export interface RegenerateTypographyResponse extends Typography {}

export interface GenerateLogoResponse {
  session_id: string;
}

export interface RefineLogoPromptResponse {
  refined_prompt: string;
}

export interface EditLogoResponse {
  logo_url: string;
  conversation_turns: number;
}

export interface SessionHistoryResponse extends SessionHistory {}

export interface GetStationeryResponse extends Stationery {}

export interface GenerateStationeryVisualsResponse {
  session_id: string;
  visuals: Record<string, string>; // item_type: url
  items_generated: string[];
}

export interface GetStationeryVisualsResponse {
  session_id: string;
  visuals: Record<string, string>; // item_type: url
  items_available: string[];
}

export interface GenerateSingleStationeryVisualResponse {
  session_id: string;
  item_type: string;
  mockup_url: string;
}

// --- Enums ---
export enum AccommodationType {
  Hotel = 'Hotel',
  ServicedApartment = 'Serviced apartment',
  Camps = 'Camps',
  Chalets = 'Chalets',
  Hostel = 'Hostel',
  ApartmentHotel = 'Apartment Hotel',
  Resorts = 'Resorts',
  HotelVilla = 'Hotel Villa',
  HeritageHotels = 'Heritage Hotels',
}

export enum VibeType {
  Luxury = 'Luxury',
  Modern = 'Modern',
  Rustic = 'Rustic',
  Boho = 'Boho',
  Industrial = 'Industrial',
  Coastal = 'Coastal',
}

// --- Error Format ---
export interface ApiError {
  error: string;
  detail: string;
  code: string;
  timestamp: string;
}
