import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'ELLE Residence',
    short_name: 'ELLE',
    description: 'Luksuzni stanovi u Doglodima, Sarajevo.',
    start_url: '/',
    display: 'standalone',
    background_color: '#100f0c',
    theme_color: '#100f0c',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
  };
}
