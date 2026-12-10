const rows = [
  { label: 'Site visit · Harbour Street', plan: '1h', real: '1h 10m', state: 'done' },
  { label: 'Revise quote · Morris kitchen', plan: '45m', real: '40m', state: 'done' },
  { label: 'Reply to client', plan: '15m', real: '—', state: 'moved' },
  { label: 'Order flashing', plan: '20m', real: '—', state: 'moved' },
] as const;

export default function RealityCheckDemo() {
  return (
    <div className="rc" role="img" aria-label="Illustration of Reality Check comparing the plan with what happened">
      <div className="rc-head">
        <div>
          <p className="rc-kicker">Reality Check</p>
          <p className="rc-title">Thursday, 18:40</p>
        </div>
        <span className="rc-badge">2 moved · 2 done</span>
      </div>
      <div className="rc-rows">
        {rows.map((row) => (
          <div className={`rc-row is-${row.state}`} key={row.label}>
            <span className="rc-mark" aria-hidden="true">
              {row.state === 'done' ? '✓' : '→'}
            </span>
            <span className="rc-label">
              {row.label}
              <small>{row.state === 'done' ? 'Finished' : 'Moved to tomorrow · site ran long'}</small>
            </span>
            <span className="rc-times mono">
              {row.plan}
              <b>{row.real}</b>
            </span>
          </div>
        ))}
      </div>
      <p className="rc-note">Nobody lost a point. Tomorrow starts with what today actually taught.</p>
    </div>
  );
}
