'use client';

const PERIODS = [
  {
    id: 'morning',
    label: 'Morning',
    range: '6am – 12pm',
    count: 2,
    load: 'Busy',
    emphasized: true,
    items: [
      { title: 'Sort out summer uniforms', meta: '45m' },
      { title: 'Deliver door to Angela Place', meta: 'Commitment · 9am' },
    ],
  },
  {
    id: 'midday',
    label: 'Midday',
    range: '12pm – 3pm',
    count: 0,
    load: 'Open',
    emphasized: false,
    items: [],
  },
  {
    id: 'afternoon',
    label: 'Afternoon',
    range: '3pm – 6pm',
    count: 1,
    load: 'Light',
    emphasized: false,
    items: [{ title: 'From subject received size categories', meta: 'Flexible' }],
  },
  {
    id: 'evening',
    label: 'Evening',
    range: '6pm onwards',
    count: 0,
    load: 'Open',
    emphasized: false,
    items: [],
  },
] as const;

export default function PeriodBoardDemo() {
  const focused = PERIODS.find((p) => p.emphasized) ?? PERIODS[0];

  return (
    <section className="period-demo" aria-label="Illustrative Today as periods of the day">
      <header className="period-demo__header">
        <div>
          <p className="period-demo__kicker">Today</p>
          <p className="period-demo__title">Your day as periods</p>
          <p className="period-demo__sub">Not another list — the work inside the day you have.</p>
        </div>
        <div className="period-demo__capacity" aria-label="72 percent capacity">
          <strong className="mono">72%</strong>
          <span>capacity</span>
        </div>
      </header>

      <div className="period-demo__cards" role="list">
        {PERIODS.map((period) => (
          <div
            key={period.id}
            role="listitem"
            className={`period-demo__card${period.emphasized ? ' is-focused' : ''}`}
            data-period={period.id}
          >
            <div className="period-demo__card-top">
              <strong>{period.label}</strong>
              <span>
                {period.count} {period.count === 1 ? 'item' : 'items'}
              </span>
            </div>
            <span className="period-demo__range">{period.range}</span>
            <span className={`period-demo__load is-${period.load.toLowerCase()}`}>{period.load}</span>
          </div>
        ))}
      </div>

      <div className="period-demo__hero">
        <header>
          <div>
            <span className="period-demo__kicker">{focused.range}</span>
            <h3>{focused.label}</h3>
          </div>
          <span className="period-demo__hero-count">
            {focused.count} {focused.count === 1 ? 'item' : 'items'}
          </span>
        </header>
        <ul className="period-demo__rows">
          {focused.items.map((item) => (
            <li key={item.title}>
              <span className="period-demo__dot" aria-hidden="true" />
              <span className="period-demo__row-copy">
                <strong>{item.title}</strong>
                <small>{item.meta}</small>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="period-demo__rest">
        <p>Rest of your day</p>
        <div className="period-demo__rest-row">
          <span>Midday · Afternoon · Evening</span>
          <span className="mono">1 item</span>
        </div>
      </div>

      <div className="period-demo__capture">
        <span aria-hidden="true">＋</span> Capture
      </div>
    </section>
  );
}
