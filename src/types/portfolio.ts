export interface PortfolioProject {
  id: string;
  name: string;
  url: string;
  category: string;
  coverImage?: string;
  preferCover?: boolean;
  accentHue?: string;
  order: number;
}

export interface Partner {
  id: string;
  name: string;
  logoUrl: string;
  url: string;
  size?: 'default' | 'lg';
  order: number;
}

export interface PartnerFormInput {
  name: string;
  logoUrl: string;
  url: string;
}

export interface PartnerValidationResult {
  valid: boolean;
  error: string;
}

export interface LeadSubmission {
  id: string;
  name: string;
  phone: string;
  email: string;
  sector: string;
  projectType: string;
  description: string;
  createdAt: string;
}

export interface LeadFormInput {
  name: string;
  phone: string;
  email: string;
  sector: string;
  customSector?: string;
  projectType: string;
  description: string;
}

export interface LeadValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof LeadFormInput, string>>;
}

export type ActivePage = 'home' | 'consultoria';

export interface ConsultoriaWaitlistInput {
  name: string;
  phone: string;
  email: string;
  profile: string;
  interest: string;
  goal: string;
}

export interface ConsultoriaWaitlistValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ConsultoriaWaitlistInput, string>>;
}
