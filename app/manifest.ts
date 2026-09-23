import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Ella',
    short_name: 'ELLA',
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
