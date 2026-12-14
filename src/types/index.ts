export type LanguageId = 'nouchi' | 'baoule' | 'dioula' | 'bete' | 'fr' | 'en' | 'ar' | 'zh' | 'ru';
export type AppScreen = 'onboarding' | 'language' | 'provider' | 'login' | 'home';
export type AppTab = 'home' | 'services' | 'requests' | 'profile';

export interface LanguageOption {
  id: LanguageId;
  name: string;
  subtitle: string;
  initials: string;
  group: 'local' | 'international';
  badge?: string;
}

export interface PromiseFeature {
  title: string;
  description: string;
  icon: 'emergency' | 'shield' | 'lock';
  badge: string;
  tone: 'green' | 'gold' | 'neutral';
}

export interface ServiceDomain {
  id: string;
  name: string;
  description: string;
  icon: string;
  highlight: string;
  detail: string;
}
