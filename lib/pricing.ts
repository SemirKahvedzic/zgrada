/**
 * Pricing helpers for ELLE Residence.
 *
 * Apartments are priced by a net (PDV-exclusive) price per m² in KM. The total
 * apartment price is: pricePerM2Km × area × (1 + PDV), shown in both KM and EUR.
 */

/** Bosnia & Herzegovina VAT (PDV). */
export const VAT_RATE = 0.17;

/** Fixed BAM↔EUR conversion (KM is pegged to the euro). */
export const KM_PER_EUR = 1.95583;

/**
 * Gross apartment price (incl. 17% PDV) derived from a net KM price-per-m².
 * Returns whole-number KM and EUR amounts.
 */
export function priceFromPerM2Km(
  pricePerM2Km: number,
  area: number
): { km: number; eur: number } {
  const km = Math.round(pricePerM2Km * area * (1 + VAT_RATE));
  const eur = Math.round(km / KM_PER_EUR);
  return { km, eur };
}
