export type Locale = 'bs' | 'en' | 'de';

export type ApartmentStatus = 'available' | 'reserved' | 'sold';

export type Orientation =
  | 'east'
  | 'west'
  | 'north'
  | 'south'
  | 'east-west'
  | 'north-south';

export interface Apartment {
  id: string;
  /** Display number, e.g. "Stan 3" */
  number: number;
  /** Type label, e.g. "A" | "B" */
  type: 'A' | 'B';
  area: number; // m²
  rooms: string; // structure key, e.g. "1.0", "2.0"
  bedrooms: number;
  bathrooms: number;
  floor: number;
  terraces: number;
  parking: boolean;
  storage: boolean; // podrum / ostava
  orientation: Orientation;
  pricePerM2Km?: number; // KM/m², net (without PDV) — drives the total when set
  price?: number; // EUR total (incl. PDV), optional
  priceKm?: number; // BAM/KM total (incl. PDV), optional
  status: ApartmentStatus;
  images: string[];
  floorplan: string; // floorplan preview image
  planImage: string; // rendered per-apartment floor plan (raster, shown in modal)
  plan: string; // per-apartment architectural plan (PDF, tlocrt)
  brochure?: string; // full building project (PDF)
}

export interface GalleryImage {
  src: string;
  width: number;
  height: number;
  category: 'exterior' | 'interior' | 'render' | 'view' | 'garage' | 'common';
  alt: string;
}

export interface LocationPoint {
  icon: string;
  key: string; // i18n key
  distance: string;
}
