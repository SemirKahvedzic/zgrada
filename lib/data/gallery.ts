import { GalleryImage } from '@/lib/types';

/**
 * Masonry gallery. Aspect ratios drive the masonry layout heights.
 * Replace / extend with real exterior, interior, render and view photos
 * via the admin panel.
 */
export const galleryImages: GalleryImage[] = [
  {
    src: '/images/exterior-corner.webp',
    width: 1600,
    height: 900,
    category: 'exterior',
    alt: 'ELLE Residence — pogled na ugao zgrade',
  },
  {
    src: '/images/exterior-front.webp',
    width: 1600,
    height: 900,
    category: 'render',
    alt: 'ELLE Residence — prednja fasada',
  },
  {
    src: '/images/exterior-parking.webp',
    width: 1600,
    height: 1067,
    category: 'garage',
    alt: 'ELLE Residence — privatni parking',
  },
  {
    src: '/images/poster-main.webp',
    width: 1080,
    height: 1620,
    category: 'interior',
    alt: 'ELLE Residence — enterijer i atmosfera',
  },
  {
    src: '/images/floorplans.webp',
    width: 1080,
    height: 1350,
    category: 'render',
    alt: 'ELLE Residence — dostupne kvadrature i tlocrti',
  },
  {
    src: '/images/collage.webp',
    width: 1080,
    height: 900,
    category: 'view',
    alt: 'ELLE Residence — kolekcija prostora',
  },
];
