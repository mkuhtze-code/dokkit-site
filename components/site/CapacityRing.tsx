const DIAL_SIZE = 88;
const DIAL_CENTER = DIAL_SIZE / 2;
const DIAL_STROKE = 5.5;
const RING_RADIUS = DIAL_CENTER - 7;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

type CapacityRingProps = {
  progress: number;
  state: 'available' | 'over';
  label: string;
  className?: string;
  revealOnView?: boolean;
};

/**
 * The app's real capacity face, shared by the homepage Today panel and the
 * period demo: same 88 viewBox, centre, stroke and radius as
 * TodayCapacityGauge. The arc only draws from a finite ratio.
 */
export default function CapacityRing({ progress, state, label, className = '', revealOnView = false }: CapacityRingProps) {
  const ratio = Number.isFinite(progress) ? Math.max(0, Math.min(progress, 1)) : 0;
  const kicker = state === 'over' ? 'OVER' : 'TIME';
  const stateName = state === 'over' ? 'over capacity' : 'available';

  return (
    <div
      className={['capacity-ring', className].filter(Boolean).join(' ')}
      role="img"
      aria-label={`Capacity: ${stateName}. ${label}`}
      data-capacity-state={state}
      data-reveal-ring={revealOnView ? '' : undefined}
      style={{ '--ring-full': RING_CIRCUMFERENCE } as React.CSSProperties}
    >
      <svg className="capacity-ring__ring" viewBox={`0 0 ${DIAL_SIZE} ${DIAL_SIZE}`} aria-hidden="true">
        <circle
          className="capacity-ring__track"
          cx={DIAL_CENTER}
          cy={DIAL_CENTER}
          r={RING_RADIUS}
          strokeWidth={DIAL_STROKE}
        />
        {ratio > 0 ? (
          <g transform={`rotate(-90 ${DIAL_CENTER} ${DIAL_CENTER})`}>
            <circle
              className="capacity-ring__progress"
              cx={DIAL_CENTER}
              cy={DIAL_CENTER}
              r={RING_RADIUS}
              strokeWidth={DIAL_STROKE}
              strokeDasharray={`${RING_CIRCUMFERENCE} ${RING_CIRCUMFERENCE}`}
              strokeDashoffset={RING_CIRCUMFERENCE * (1 - ratio)}
            />
          </g>
        ) : null}
      </svg>
      <span className="capacity-ring__copy">
        <span className="capacity-ring__kicker" aria-hidden="true">{kicker}</span>
        <strong>{label}</strong>
      </span>
    </div>
  );
}
