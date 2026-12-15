import s from '../styles/modules/Plan.module.css';

const R = 52;
const C = 2 * Math.PI * R;

/** Anillo de créditos (decorativo): el texto equivalente va siempre al lado. */
export function CreditRing({ value, max, size = 120 }: { value: number; max: number; size?: number }) {
  const ratio = Math.min(1, max > 0 ? value / max : 0);
  return (
    <div style={{ position: 'relative', width: size, height: size }} aria-hidden="true">
      <svg className={s.ring} viewBox="0 0 120 120" width={size} height={size}>
        <circle className={s.ringTrack} cx="60" cy="60" r={R} />
        {ratio > 0 && <circle className={s.ringValue} cx="60" cy="60" r={R} strokeDasharray={`${ratio * C} ${C}`} />}
      </svg>
      <span style={{ position: 'absolute', inset: 0, display: 'grid', placeContent: 'center', textAlign: 'center', lineHeight: 1.1 }}>
        <span className={s.ringLabel}>{value}</span>
        <span style={{ fontSize: '.8125rem', fontWeight: 600, color: 'var(--text-muted)' }}>de {max}</span>
      </span>
    </div>
  );
}
