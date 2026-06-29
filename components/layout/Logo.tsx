import { site } from '@/lib/data/site';

export function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#home" className={`group flex flex-col leading-none ${className}`} aria-label={`${site.brand} ${site.brandSuffix}`}>
      <span className="font-display text-2xl font-semibold tracking-[0.2em] text-gold transition-colors sm:text-[1.7rem]">
        {site.brand}
      </span>
      <span className="text-[0.55rem] font-medium uppercase tracking-[0.5em] opacity-70">
        {site.brandSuffix}
      </span>
    </a>
  );
}
