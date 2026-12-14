import type { LanguageOption, PromiseFeature, ServiceDomain } from '../types';

export const communes: readonly string[] = [
  'Cocody', 'Yopougon', 'Marcory', 'Koumassi', 'Plateau', 'Treichville', 'Riviera', 'Bingerville',
];

export const promiseFeatures: readonly PromiseFeature[] = [
  { title: 'Urgence & Dépannage 24/7', description: 'Plomberie, électricité, pharmacie de garde ou infirmier à domicile.', icon: 'emergency', badge: 'SOS', tone: 'green' },
  { title: 'Pros Vérifiés & Notés', description: 'Identité contrôlée et avis réels à Cocody, Yopougon, Marcory et partout à Abidjan.', icon: 'shield', badge: 'KYC Validé · 4.9/5', tone: 'gold' },
  { title: 'Paiement sous Séquestre', description: 'Votre argent reste bloqué en sécurité jusqu’à validation avec ton code OTP.', icon: 'lock', badge: 'Zéro Arnaque', tone: 'neutral' },
];

export const languages: readonly LanguageOption[] = [
  { id: 'nouchi', name: 'Nouchi', subtitle: 'L’argot d’Abidjan · « On est ensemble ! »', initials: 'CI', group: 'local', badge: 'Populaire' },
  { id: 'baoule', name: 'Baoulé', subtitle: 'Langue akan du centre et des lagunes', initials: 'CI', group: 'local' },
  { id: 'dioula', name: 'Dioula', subtitle: 'N’ko / Phonétique commerciale', initials: 'CI', group: 'local' },
  { id: 'bete', name: 'Bété', subtitle: 'Langue et culture de l’ouest ivoirien', initials: 'CI', group: 'local' },
  { id: 'fr', name: 'Français', subtitle: 'Langue officielle ivoirienne', initials: 'FR', group: 'international', badge: 'Par défaut' },
  { id: 'en', name: 'English', subtitle: 'Business & ECOWAS neighborhood', initials: 'GB', group: 'international' },
  { id: 'ar', name: 'العربية (Arabe)', subtitle: 'Communauté commerçante', initials: 'LB', group: 'international' },
  { id: 'zh', name: '中文 (Chinois)', subtitle: 'Partenaires techniques & imports', initials: 'CN', group: 'international' },
  { id: 'ru', name: 'Русский (Russe)', subtitle: 'Coopération & diplomatie', initials: 'RU', group: 'international' },
];

export const serviceDomains: readonly ServiceDomain[] = [
  { id: 'artisans', name: 'Artisans', description: 'Plomberie, électricité, froid & split', icon: '🛠️', highlight: '3-min GPS', detail: '2 500 CFA dès' },
  { id: 'sante', name: 'Santé', description: 'Pharmacies de garde, soins infirmiers', icon: '🩺', highlight: '24/7', detail: 'Chiffré SSL' },
  { id: 'urgences', name: 'Urgences', description: 'Pompiers, ambulances et assistance locale', icon: '🚨', highlight: 'Direct', detail: 'Alerte immédiate' },
  { id: 'maison', name: 'Maison', description: 'Ménage, entretien et petits travaux', icon: '🏠', highlight: 'Vérifiés', detail: 'Dès 3 000 CFA' },
  { id: 'transport', name: 'Transport', description: 'Livraison et déplacements à Abidjan', icon: '🛵', highlight: 'À proximité', detail: 'Suivi sécurisé' },
  { id: 'beaute', name: 'Beauté', description: 'Coiffure et soins à domicile', icon: '✨', highlight: 'Sur rendez-vous', detail: 'Pros notés' },
];
