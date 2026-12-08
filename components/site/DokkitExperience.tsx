'use client';

import { useState } from 'react';
import Link from 'next/link';
import DayConsole from './DayConsole';
import DayClose from './DayClose';
import JobsSnapshot from './JobsSnapshot';
import MeetingsSnapshot from './MeetingsSnapshot';
import TravelSnapshot from './TravelSnapshot';
import PatternsSnapshot from './PatternsSnapshot';
import FaqList from './FaqList';
import DokkitMark from './DokkitMark';
import { AppLink, SiteFooter } from './SiteChrome';

const lenses = [
  { id: 'jobs', number: '01', name: 'Jobs', line: 'The work has a wider life.', description: 'Keep the job, its moving parts and the work that belongs to it connected to the day.', Component: JobsSnapshot },
  { id: 'meetings', number: '02', name: 'Meetings', line: 'The conversation stays useful.', description: 'Appointments, decisions, people and follow-up work stay attached to the day they affect.', Component: MeetingsSnapshot },
  { id: 'travel', number: '03', name: 'Travel', line: 'The day can move with you.', description: 'Places, routes, stops and the work around them remain part of one continuous plan.', Component: TravelSnapshot },
  { id: 'patterns', number: '04', name: 'Patterns', line: 'Experience becomes context.', description: 'See what tends to take time, what moves and what tomorrow should know—without a scorecard.', Component: PatternsSnapshot },
] as const;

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
      <header className="experience-nav">
        <Link href="/" className="experience-brand"><DokkitMark /><span>DOKKIT</span></Link>
        <nav aria-label="Main navigation">
          <a href="#day">The day</a>
          <a href="#system">The system</a>
          <a href="#lenses">The lenses</a>
        </nav>
        <AppLink className="experience-nav-cta">Open Dokkit <span>↗</span></AppLink>
        <div className="masthead-day" aria-hidden="true"><span /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><b /></div>
      </header>

      <section className="experience-hero" id="top">
        <div className="hero-index"><span>01</span><i /> A BETTER WAY TO HOLD THE DAY</div>
        <div className="hero-copy">
          <h1>Work happens.<br /><em>Make the day</em><br />make sense.</h1>
          <div className="hero-aside">
            <p>Not another list to keep tidy. A living picture of the work, commitments and time you actually have.</p>
            <a href="#day" className="hero-discover"><span>Explore the day</span><b>↓</b></a>
          </div>
        </div>
        <div className="hero-bottomline">
          <span>CAPTURE → UNDERSTAND → FIT → ADAPT</span>
          <span className="hero-coordinate">A DAY INSTRUMENT / 01—24</span>
        </div>
        <div className="hero-rail" aria-hidden="true">
          <span className="rail-time">09</span><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><span className="rail-time">18</span>
        </div>
      </section>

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

      <section className="experience-live" id="day">
        <div className="live-heading">
          <div><p className="section-kicker"><span>03</span> PUT IT TO WORK</p><h2>Give it your day.</h2></div>
          <p>Change the clock. Add work. Remove something. Watch the day respond.</p>
        </div>
        <div className="live-frame">
          <div className="live-frame-top"><span><i /> LIVE DAY MODEL</span><span>INTERACTIVE / SAMPLE DATA</span></div>
          <DayConsole />
          <div className="live-frame-foot"><span>FIXED COMMITMENTS HOLD</span><span>FLEXIBLE WORK FINDS ROOM</span><span>OVERFLOW IS CARRIED FORWARD</span></div>
        </div>
        <div className="live-caption"><span>THE DAY IS THE PRIMARY OBJECT.</span><span>NOT THE TASK LIST.</span></div>
      </section>

      <section className="experience-logic">
        <p className="section-kicker"><span>04</span> HOW DOKKIT THINKS</p>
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
          <div><p className="section-kicker"><span>05</span> ONE DAY. MANY LENSES.</p><h2>Everything connected.<br /><em>Nothing duplicated.</em></h2></div>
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
        <div><p className="section-kicker"><span>06</span> EXPERIENCE ACCUMULATES</p><h2>Tomorrow starts<br />with <em>what today taught.</em></h2></div>
        <p className="memory-copy">Time estimates, repeated work and what tends to move become useful context. Not a productivity score. Not a judgement. Just a better starting point for the next day.</p>
      </section>

      <section className="experience-faq">
        <div><p className="section-kicker"><span>07</span> NO MYSTERY</p><h2>Built for<br /><em>real work.</em></h2><p>Dokkit is a tool, not a temple. It should fit the work—not ask you to organise your life around it.</p><Link href="/how-it-works" className="experience-text-link">See how it works ↗</Link></div>
        <div className="faq-panel"><FaqList /></div>
      </section>

      <DayClose />
      <SiteFooter />
    </main>
  );
}
