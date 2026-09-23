'use client';

import { usePathname } from 'next/navigation';
import { site } from '@/lib/data/site';

export function Logo({ className = '', onClick }: { className?: string; onClick?: () => void }) {
  const pathname = usePathname();

  // On the home page keep the bare hash so it stays a smooth in-page scroll;
  // anywhere else the logo has to actually navigate back to the home page.
  const href = pathname === '/' ? '#home' : '/';

  return (
    <a
      href={href}
      onClick={onClick}
      className={`group flex flex-col leading-none ${className}`}
      aria-label={site.brand}
    >
      <span className="font-logo text-[2.25rem] font-normal leading-none text-gold transition-colors sm:text-[2.6rem]">
        {site.brand}
      </span>
    </a>
  );
}
