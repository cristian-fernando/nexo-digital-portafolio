export type BusinessType = 'restaurante' | 'industria' | 'servicios' | 'profesional' | 'otro';

export interface LeadFormData {
  fullName: string;
  companyName: string;
  businessType: BusinessType;
  hasWebsite: 'si' | 'no';
  needs: string[];
  businessDescription?: string;
  desiredOutcome?: string;
  email: string;
  phone: string;
  message?: string;
  submittedAt?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: 'Restaurante' | 'Industrial' | 'Servicios' | 'Profesional';
  clientName: string;
  before: {
    title: string;
    description: string;
    metrics: string[];
    image: string;
  };
  after: {
    title: string;
    description: string;
    metrics: string[];
    features: string[];
    image: string;
  };
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface ServiceEcosystem {
  id: BusinessType;
  title: string;
  subtitle: string;
  badge: string;
  iconName: string;
  features: {
    title: string;
    description: string;
    icon: string;
  }[];
  mockupData: {
    heading: string;
    subheading: string;
    badgeText: string;
    previewUrl?: string;
    items: string[];
  };
}
