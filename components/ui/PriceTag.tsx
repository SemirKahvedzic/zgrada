/**
 * Shows KM and/or EUR price (KM is the primary currency).
 * - both present  → KM primary + EUR secondary line
 * - one present   → just that one
 * - none present  → renders nothing (null)
 */
export function PriceTag({
  eur,
  km,
  variant = 'card',
  className = '',
}: {
  eur?: number;
  km?: number;
  variant?: 'card' | 'detail';
  className?: string;
}) {
  const hasEur = typeof eur === 'number' && !Number.isNaN(eur);
  const hasKm = typeof km === 'number' && !Number.isNaN(km);
  if (!hasEur && !hasKm) return null;

  const fmt = (n: number) => new Intl.NumberFormat('de-DE').format(n);
  const primary = hasKm ? `${fmt(km as number)} KM` : `${fmt(eur as number)} €`;
  const secondary = hasKm && hasEur ? `${fmt(eur as number)} €` : null;

  const primaryCls =
    variant === 'detail'
      ? 'font-display text-2xl font-semibold text-gold'
      : 'font-display text-2xl font-semibold';

  return (
    <span className={`inline-flex flex-col leading-tight ${className}`}>
      <span className={primaryCls}>{primary}</span>
      {secondary && <span className="text-xs font-medium text-muted">{secondary}</span>}
    </span>
  );
}
