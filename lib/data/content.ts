import { LocationPoint } from '@/lib/types';

/** Feature cards for "O projektu" / "Zašto baš ovaj projekat" — keys map to i18n. */
export const features = [
  { icon: 'building', key: 'premium' },
  { icon: 'leaf', key: 'energy' },
  { icon: 'pin', key: 'location' },
  { icon: 'sparkle', key: 'design' },
  { icon: 'car', key: 'parking' },
  { icon: 'elevator', key: 'elevator' },
  { icon: 'shield', key: 'security' },
  { icon: 'tree', key: 'quiet' },
] as const;

/** Nearby points of interest with distances. */
export const locationPoints: LocationPoint[] = [
  { icon: 'school', key: 'school', distance: '350 m' },
  { icon: 'kindergarten', key: 'kindergarten', distance: '400 m' },
  { icon: 'market', key: 'market', distance: '120 m' },
  { icon: 'pharmacy', key: 'pharmacy', distance: '300 m' },
  { icon: 'hospital', key: 'hospital', distance: '1.8 km' },
  { icon: 'bus', key: 'bus', distance: '200 m' },
  { icon: 'center', key: 'center', distance: '2 km' },
  { icon: 'airport', key: 'airport', distance: '4 km' },
];

/** FAQ — keys map to i18n question/answer pairs. */
export const faqKeys = ['delivery', 'payment', 'reserve', 'parking', 'pets', 'legal'] as const;

/** Testimonials. Names kept generic; quotes localized. */
export const testimonials = [
  { id: 't1', name: 'Amela H.', roleKey: 'buyer', initials: 'AH' },
  { id: 't2', name: 'Damir K.', roleKey: 'investor', initials: 'DK' },
  { id: 't3', name: 'Selma & Tarik', roleKey: 'family', initials: 'ST' },
];
