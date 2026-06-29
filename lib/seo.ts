import { site } from '@/lib/data/site';

/** JSON-LD structured data for the residential project (schema.org). */
export function buildJsonLd() {
  const url = site.url;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'RealEstateAgent',
        '@id': `${url}/#agency`,
        name: site.agency,
        description: site.agencyTagline,
        telephone: site.phone,
        email: site.email,
        url,
        address: {
          '@type': 'PostalAddress',
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressRegion: site.address.region,
          addressCountry: 'BA',
        },
        sameAs: [site.social.facebook, site.social.instagram],
      },
      {
        '@type': 'ApartmentComplex',
        '@id': `${url}/#residence`,
        name: 'ELLE Residence',
        description:
          'Luksuzni stanovi u novoizgrađenoj stambenoj zgradi u Doglodima, Sarajevo. Stanovi od 57,49 m² do 63,14 m².',
        url,
        numberOfAccommodationUnits: site.units.total,
        image: [`${url}/images/exterior-corner.webp`, `${url}/images/exterior-front.webp`],
        address: {
          '@type': 'PostalAddress',
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressRegion: site.address.region,
          addressCountry: 'BA',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: site.geo.lat,
          longitude: site.geo.lng,
        },
        amenityFeature: [
          { '@type': 'LocationFeatureSpecification', name: 'Parking', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Elevator', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Balcony', value: true },
        ],
      },
    ],
  };
}
