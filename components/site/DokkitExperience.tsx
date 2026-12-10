'use client';

import { Fragment, useState } from 'react';
import Link from 'next/link';
import DokkitMark from './DokkitMark';
import DayConsole from './DayConsole';
import DayScene from './DayScene';
import DayClose from './DayClose';
import JobsSnapshot from './JobsSnapshot';
import MeetingsSnapshot from './MeetingsSnapshot';
import TravelSnapshot from './TravelSnapshot';
import PatternsSnapshot from './PatternsSnapshot';
import FaqList from './FaqList';

const lenses = [
  { id: 'jobs', number: '01', name: 'Jobs', line: 'The work has a wider life.', description: 'Keep the job, its moving parts and the work that belongs to it connected to the day.', Component: JobsSnapshot },
  { id: 'meetings', number: '02', name: 'Meetings', line: 'The conversation stays useful.', description: 'Appointments, decisions, people and follow-up work stay attached to the day they affect.', Component: MeetingsSnapshot },
  { id: 'travel', number: '03', name: 'Travel', line: 'The day can move with you.', description: 'Places, routes, stops and the work around them remain part of one continuous plan.', Component: TravelSnapshot },
  { id: 'patterns', number: '04', name: 'Patterns', line: 'Experience becomes context.', description: 'See what tends to take time, what moves and what tomorrow should know—without a scorecard.', Component: PatternsSnapshot },
] as const;

const promises = [
  'Fixed time holds',
  'Flexible work finds room',
  'Nothing quietly disappears',
  'The day is the source of truth',
  'Jobs, meetings and travel stay attached',
  'Experience becomes context',
];

const principles = [
  ['Fixed time stays fixed', 'Appointments and commitments hold their place. Flexible work has to fit around reality.'],
  ['Nothing quietly disappears', 'When the day cannot hold everything, the work is carried forward deliberately.'],
  ['The day is the source of truth', 'Jobs, meetings and travel add context to the day. They do not create separate systems to maintain.'],
];

export default function DokkitExperience() {
  const [activeLens, setActiveLens] = useState<(typeof lenses)[number]['id']>('jobs');
  const active = lenses.find((lens) => lens.id === activeLens) ?? lenses[0];
  const LensView = active.Component;

  return (
    <main className="experience">
      <div className="experience-grain" aria-hidden="true" />

      <section className="experience-hero" id="top">
        <DayScene />
        <div className="hero-index"><span>01</span><i /> A BETTER WAY TO HOLD THE DAY</div>
        <div className="hero-copy">
          <div className="hero-statement">
            <h1>Work happens.<br /><em>Make the day</em><br />make sense.</h1>
            <div className="hero-aside">
              <p>Not another list to keep tidy. A living picture of the work, commitments and time you actually have.</p>
              <a href="#system" className="hero-discover"><span>See how the day holds together</span><b>↓</b></a>
            </div>
          </div>
          <div className="hero-product" id="day">
            <div className="hero-product-top"><span><i /> THE DAY, IN VIEW</span><span>INTERACTIVE / SAMPLE DATA</span></div>
            <DayConsole />
            <div className="hero-product-foot"><span>FIXED TIME HOLDS</span><span>FLEXIBLE WORK FINDS ROOM</span></div>
          </div>
        </div>
        <div className="hero-bottomline">
          <span>CAPTURE → UNDERSTAND → FIT → ADAPT</span>
          <span className="hero-coordinate">THE DAY IS THE PRIMARY OBJECT.</span>
        </div>
      </section>

      <div className="hero-ticker" aria-hidden="true">
        <div className="hero-ticker-track">
          {[0, 1].map((copy) => (
            <div className="hero-ticker-set" key={copy}>
              {promises.map((promise, index) => (
                <Fragment key={`${copy}-${promise}`}>
                  <span>
                    <b>{String(index + 1).padStart(2, '0')}</b> {promise}
                  </span>
                  <i />
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="experience-intro" id="system">
        <p className="section-kicker"><span>02</span> THE PROBLEM WITH PLANNING</p>
        <div className="intro-grid">
          <h2>A list knows<br />what you have.<br /><em>Not what fits.</em></h2>
          <div className="intro-copy">
            <p>Your day is not a collection of independent tasks. It is a moving set of promises, places, conversations and work competing for the same finite hours.</p>
            <p>Dokkit gives those pieces one place to make sense—then keeps that picture honest as the day changes.</p>
          </div>
        </div>
      </section>

      <section className="experience-logic">
        <p className="section-kicker"><span>03</span> HOW DOKKIT THINKS</p>
        <div className="logic-head"><h2>Structure without<br /><em>pretending.</em></h2><p>Planning should be useful because it reflects reality—not because it looks complete.</p></div>
        <div className="principle-list">
          {principles.map(([title, body], index) => (
            <article className="principle-row" key={title}>
              <span className="principle-no">0{index + 1}</span><h3>{title}</h3><p>{body}</p><span className="principle-mark">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-lenses" id="lenses">
        <div className="lenses-head">
          <div><p className="section-kicker"><span>04</span> ONE DAY. MANY LENSES.</p><h2>Everything connected.<br /><em>Nothing duplicated.</em></h2></div>
          <p>Move between the parts of your work without losing the day they belong to.</p>
        </div>
        <div className="lens-explorer">
          <div className="lens-tabs" role="tablist" aria-label="Explore Dokkit lenses">
            {lenses.map((lens) => (
              <button key={lens.id} type="button" role="tab" aria-selected={activeLens === lens.id} className={activeLens === lens.id ? 'is-active' : ''} onClick={() => setActiveLens(lens.id)}>
                <span>{lens.number}</span><strong>{lens.name}</strong><i>↗</i>
              </button>
            ))}
          </div>
          <div className="lens-display" role="tabpanel" key={activeLens}>
            <div className="lens-display-copy"><span className="lens-display-number">{active.number} / {active.name.toUpperCase()}</span><h3>{active.line}</h3><p>{active.description}</p></div>
            <div className="lens-display-product"><LensView /></div>
          </div>
        </div>
      </section>

      <section className="experience-memory">
        <div className="memory-mark"><DokkitMark decorative /><span>THE LONG VIEW</span></div>
        <div><p className="section-kicker"><span>05</span> EXPERIENCE ACCUMULATES</p><h2>Tomorrow starts<br />with <em>what today taught.</em></h2></div>
        <p className="memory-copy">Time estimates, repeated work and what tends to move become useful context. Not a productivity score. Not a judgement. Just a better starting point for the next day.</p>
      </section>

      <section className="experience-faq">
        <div><p className="section-kicker"><span>06</span> NO MYSTERY</p><h2>Built for<br /><em>real work.</em></h2><p>Dokkit is a tool, not a temple. It should fit the work—not ask you to organise your life around it.</p><Link href="/how-it-works" className="experience-text-link">See how it works ↗</Link><div className="experience-faq-contact"><span>Still unsure?</span><a href="mailto:support@dokkit.space">support@dokkit.space</a></div></div>
        <div className="faq-panel"><FaqList /></div>
      </section>

      <DayClose />
    </main>
  );
}
