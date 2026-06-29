'use client';

import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const alignClass =
    align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';
  return (
    <div className={`flex max-w-2xl flex-col gap-4 ${alignClass} ${className}`}>
      {eyebrow && (
        <Reveal direction="fade">
          <span className="eyebrow">
            <span className="h-px w-6 bg-gold" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal>
        <h2 className="text-3xl font-semibold leading-tight text-balance sm:text-4xl md:text-[2.75rem]">
          {title}
        </h2>
      </Reveal>
      {lead && (
        <Reveal delay={0.1}>
          <p className="text-base leading-relaxed text-muted sm:text-lg">{lead}</p>
        </Reveal>
      )}
    </div>
  );
}
