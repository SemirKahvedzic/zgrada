/** Lightweight cross-component bridge so the apartment detail CTA can
 *  pre-select the unit in the contact form and scroll to it. */

export const SELECT_APARTMENT_EVENT = 'elle:select-apartment';

export function requestApartmentInquiry(apartmentId: string) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent(SELECT_APARTMENT_EVENT, { detail: apartmentId })
  );
  const el = document.getElementById('contact');
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
