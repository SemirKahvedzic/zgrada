import { SVGProps } from 'react';

export type IconName =
  | 'building' | 'leaf' | 'pin' | 'sparkle' | 'car' | 'elevator' | 'shield' | 'tree'
  | 'school' | 'kindergarten' | 'market' | 'pharmacy' | 'hospital' | 'bus' | 'center' | 'airport'
  | 'arrow-right' | 'arrow-down' | 'phone' | 'whatsapp' | 'viber' | 'menu' | 'close' | 'sun' | 'moon'
  | 'share' | 'heart' | 'heart-filled' | 'check' | 'chevron-down' | 'play' | 'download'
  | 'facebook' | 'instagram' | 'map-pin' | 'mail' | 'bed' | 'bath' | 'ruler' | 'compass'
  | 'layers' | 'box' | 'globe' | 'plus' | 'logout' | 'edit' | 'trash' | 'image' | 'table';

const paths: Record<IconName, JSX.Element> = {
  building: <><path d="M3 21h18M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M19 21V11a2 2 0 0 0-2-2h-2" /><path d="M9 7h2M9 11h2M9 15h2" /></>,
  leaf: <><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6" /></>,
  pin: <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>,
  sparkle: <><path d="M12 3l1.9 5.8L20 10.7l-6.1 1.9L12 18.4l-1.9-5.8L4 10.7l6.1-1.9L12 3Z" /></>,
  car: <><path d="M5 17H3v-5l2-5h14l2 5v5h-2" /><circle cx="7.5" cy="17.5" r="1.5" /><circle cx="16.5" cy="17.5" r="1.5" /><path d="M5 11h14" /></>,
  elevator: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M9 9l3-3 3 3M9 15l3 3 3-3" /></>,
  shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></>,
  tree: <><path d="M12 22v-7M9 9l3 6 3-6M12 3 8 9h8L12 3Z" /><path d="M7 13h10l-5 2-5-2Z" /></>,
  school: <><path d="m4 10 8-4 8 4-8 4-8-4Z" /><path d="M4 10v6M20 10v6M8 12v5c0 1 1.8 2 4 2s4-1 4-2v-5" /></>,
  kindergarten: <><circle cx="12" cy="8" r="3" /><path d="M5 21v-2a7 7 0 0 1 14 0v2" /><path d="M9 21v-3M15 21v-3" /></>,
  market: <><path d="M3 3h2l2 12h11l2-8H6" /><circle cx="9" cy="19" r="1.5" /><circle cx="17" cy="19" r="1.5" /></>,
  pharmacy: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M12 8v8M8 12h8" /></>,
  hospital: <><path d="M3 21h18M5 21V7l7-4 7 4v14" /><path d="M12 9v6M9 12h6" /></>,
  bus: <><rect x="4" y="4" width="16" height="13" rx="2" /><path d="M4 11h16M8 17v3M16 17v3" /><circle cx="8" cy="14" r="1" /><circle cx="16" cy="14" r="1" /></>,
  center: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3" /></>,
  airport: <><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5L21 16Z" /></>,
  'arrow-right': <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  'arrow-down': <><path d="M12 5v14M6 13l6 6 6-6" /></>,
  phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.5a16 16 0 0 0 6 6l1.1-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.6 2.6.7a2 2 0 0 1 1.7 2Z" /></>,
  whatsapp: <><path d="M3 21l1.65-4.8A8.5 8.5 0 1 1 7.8 19.3L3 21Z" /><path d="M8.5 8.5c0 4 3 7 7 7 .7 0 1.3-.6 1.3-1l-.1-1.4c0-.3-.3-.5-.6-.4l-1.6.5-1.7-1.7.5-1.6c.1-.3-.1-.6-.4-.6L11 8.7c-.4 0-1 .6-1 1.3" /></>,
  viber: <><path d="M12 3.3c-4.4 0-7.9 2.8-7.9 6.3 0 2 1.1 3.8 2.8 5 .1 1-.2 2.1-.8 3.2 1.4-.3 2.6-.9 3.5-1.5.8.2 1.6.3 2.4.3 4.4 0 7.9-2.8 7.9-6.3S16.4 3.3 12 3.3Z" /><path d="M9.7 8.2c-.4-.2-.8 0-1 .4-.5 1-.2 2.3.9 3.4 1.1 1.1 2.4 1.4 3.4.9.4-.2.6-.6.4-1l-.4-.9c-.1-.3-.4-.4-.7-.3l-.8.3-1.2-1.2.3-.8c.1-.3 0-.6-.3-.7l-.9-.4Z" /></>,
  menu: <><path d="M3 6h18M3 12h18M3 18h18" /></>,
  close: <><path d="M18 6 6 18M6 6l12 12" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M5 5l1.5 1.5M17.5 17.5 19 19M2 12h2M20 12h2M5 19l1.5-1.5M17.5 6.5 19 5" /></>,
  moon: <><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></>,
  share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" /></>,
  heart: <><path d="M19 14c1.5-1.5 3-3.2 3-5.5A4.5 4.5 0 0 0 12 5.5 4.5 4.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7 7-7Z" /></>,
  'heart-filled': <><path d="M19 14c1.5-1.5 3-3.2 3-5.5A4.5 4.5 0 0 0 12 5.5 4.5 4.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7 7-7Z" fill="currentColor" stroke="none" /></>,
  check: <><path d="M20 6 9 17l-5-5" /></>,
  'chevron-down': <><path d="m6 9 6 6 6-6" /></>,
  play: <><circle cx="12" cy="12" r="10" /><path d="m10 8 6 4-6 4V8Z" fill="currentColor" stroke="none" /></>,
  download: <><path d="M12 3v12M7 10l5 5 5-5M5 21h14" /></>,
  facebook: <><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" /></>,
  instagram: <><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
  'map-pin': <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m2 7 10 6 10-6" /></>,
  bed: <><path d="M2 4v16M2 9h16a4 4 0 0 1 4 4v7M2 14h20" /><path d="M6 9V7a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" /></>,
  bath: <><path d="M4 12V5a2 2 0 0 1 4 0M2 12h20v3a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4v-3ZM5 19l-1 2M19 19l1 2" /></>,
  ruler: <><path d="m3 17 14-14 4 4L7 21l-4-4Z" /><path d="m7 9 2 2M11 5l2 2M5 13l2 2" /></>,
  compass: <><circle cx="12" cy="12" r="10" /><path d="m16 8-2 6-6 2 2-6 6-2Z" /></>,
  layers: <><path d="m12 2 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 17l9 5 9-5" /></>,
  box: <><path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" /><path d="m3 8 9 5 9-5M12 13v9" /></>,
  globe: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z" /></>,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" /></>,
  edit: <><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></>,
  trash: <><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M6 6v14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V6" /></>,
  image: <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-5-5L5 21" /></>,
  table: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M3 15h18M9 3v18M15 3v18" /></>,
};

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 24, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
