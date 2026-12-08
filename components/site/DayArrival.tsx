'use client';

import { useEffect, useState } from 'react';
import DokkitMark from './DokkitMark';

const SESSION_KEY = 'dokkit-cinematic-arrival';

export default function DayArrival() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.location.hash) return;
    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) return;
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Storage can be unavailable; the arrival remains skippable.
    }
    setVisible(true);
    const fallback = window.setTimeout(() => setVisible(false), 5400);
    return () => window.clearTimeout(fallback);
  }, []);

  useEffect(() => {
    if (!visible) return;
    document.body.classList.add('has-day-arrival');
    return () => document.body.classList.remove('has-day-arrival');
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="day-arrival" role="region" aria-label="Dokkit opening sequence"
      onAnimationEnd={(event) => { if (event.target === event.currentTarget) setVisible(false); }}>
      <div className="day-arrival-atmosphere" aria-hidden="true" />
      <div className="day-arrival-content">
        <div className="day-arrival-mark" aria-hidden="true"><DokkitMark decorative /></div>
        <svg className="day-arrival-scene" viewBox="0 0 1200 680" role="img"
          aria-label="Dokkit captures a site visit, a quote and an invoice, then fits flexible work around a fixed appointment in the day">
          <defs>
            <linearGradient id="arrival-steel" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#6689ff" stopOpacity=".42" />
              <stop offset=".5" stopColor="#9bb3ff" />
              <stop offset="1" stopColor="#6689ff" stopOpacity=".5" />
            </linearGradient>
          </defs>
          <g className="arrival-grid" fill="none" stroke="#a8b7c4" strokeOpacity=".12">
            {Array.from({ length: 18 }, (_, i) => <path key={`v-${i}`} d={`M ${70+i*62} 74 V 606`} />)}
            {Array.from({ length: 9 }, (_, i) => <path key={`h-${i}`} d={`M 70 ${92+i*62} H 1130`} />)}
          </g>
          <g className="arrival-workspace">
            <rect className="arrival-window" x="72" y="92" width="1056" height="496" rx="18" />
            <path className="arrival-window-rule" d="M 72 150 H 1128" />
            <circle cx="101" cy="121" r="4" /><circle cx="118" cy="121" r="4" /><circle cx="135" cy="121" r="4" />
            <g className="arrival-brand">
              <text x="164" y="126">DOKKIT</text><path d="M 247 112 V 132" /><text x="270" y="126">TODAY</text>
            </g>
            <g className="arrival-top-readout"><text x="1000" y="125" textAnchor="end">14:30</text><text x="1090" y="125" textAnchor="end">LIVE DAY</text></g>
          </g>
          <g className="arrival-capture">
            <rect className="arrival-panel" x="94" y="174" width="300" height="382" rx="10" />
            <text className="arrival-eyebrow" x="120" y="211">01 / CAPTURE</text>
            <text className="arrival-panel-title" x="120" y="250">Get it out of your head.</text>
            <rect className="arrival-input" x="120" y="276" width="248" height="58" rx="6" />
            <text className="arrival-input-prompt" x="139" y="310">What's on today?</text>
            <path className="arrival-input-caret" d="M 344 294 V 316" />
            <g className="arrival-capture-row capture-one">
              <circle cx="132" cy="370" r="4" /><text x="148" y="375">Finish the Harbour St quote</text><text className="arrival-row-meta" x="365" y="375" textAnchor="end">45m</text>
            </g>
            <path className="arrival-row-rule" d="M 120 391 H 368" />
            <g className="arrival-capture-row capture-two">
              <circle className="arrival-fixed-dot" cx="132" cy="423" r="4" /><text x="148" y="428">Site visit</text><text className="arrival-row-meta" x="365" y="428" textAnchor="end">9am</text>
            </g>
            <path className="arrival-row-rule" d="M 120 444 H 368" />
            <g className="arrival-capture-row capture-three">
              <circle cx="132" cy="476" r="4" /><text x="148" y="481">Invoice run</text><text className="arrival-row-meta" x="365" y="481" textAnchor="end">30m</text>
            </g>
            <g className="arrival-capture-foot"><path d="M 120 516 H 368" /><text x="120" y="539">THREE PIECES OF REAL WORK</text></g>
          </g>
          <g className="arrival-day">
            <rect className="arrival-panel" x="414" y="174" width="692" height="382" rx="10" />
            <text className="arrival-eyebrow" x="440" y="211">02 / FIT THE DAY</text>
            <text className="arrival-panel-title" x="440" y="250">A day with room to move.</text>
            <g className="arrival-capacity">
              <text x="1080" y="211" textAnchor="end">1H 45M BOOKED</text>
              <text x="1080" y="235" textAnchor="end">OF 3H 30M AVAILABLE</text>
              <rect x="440" y="269" width="640" height="4" rx="2" />
              <rect className="arrival-capacity-fill" x="440" y="269" width="410" height="4" rx="2" />
              <text className="arrival-capacity-spare" x="1080" y="295" textAnchor="end">2H 15M SPARE</text>
            </g>
            <g className="arrival-period period-morning">
              <rect className="arrival-period-bg" x="440" y="316" width="640" height="48" rx="5" />
              <text className="arrival-period-name" x="458" y="345">MORNING</text>
              <rect className="arrival-fixed-task" x="610" y="327" width="204" height="26" rx="4" />
              <circle className="arrival-fixed-indicator" cx="625" cy="340" r="4" />
              <text className="arrival-fixed-label" x="637" y="344">SITE VISIT · 9AM</text>
              <text className="arrival-fixed-tag" x="800" y="344" textAnchor="end">FIXED</text>
              <rect className="arrival-task" x="831" y="327" width="230" height="26" rx="4" />
              <text className="arrival-task-label" x="843" y="344">Harbour St quote</text>
              <text className="arrival-task-duration" x="1048" y="344" textAnchor="end">45m</text>
            </g>
            <g className="arrival-period period-midday">
              <rect className="arrival-period-bg" x="440" y="372" width="640" height="40" rx="5" />
              <text className="arrival-period-name" x="458" y="397">MIDDAY</text>
              <path className="arrival-empty-line" d="M 610 392 H 1058" />
              <text className="arrival-empty-label" x="834" y="397" textAnchor="middle">ROOM TO PLACE WORK</text>
            </g>
            <g className="arrival-period period-afternoon">
              <rect className="arrival-period-bg" x="440" y="420" width="640" height="48" rx="5" />
              <text className="arrival-period-name" x="458" y="449">AFTERNOON</text>
              <rect className="arrival-task arrival-task-secondary" x="610" y="431" width="174" height="26" rx="4" />
              <text className="arrival-task-label" x="622" y="448">Invoice run</text>
              <text className="arrival-task-duration" x="770" y="448" textAnchor="end">30m</text>
              <path className="arrival-empty-line" d="M 800 444 H 1058" />
            </g>
            <g className="arrival-period period-evening">
              <rect className="arrival-period-bg" x="440" y="476" width="640" height="40" rx="5" />
              <text className="arrival-period-name" x="458" y="501">EVENING</text><path className="arrival-empty-line" d="M 610 496 H 1058" />
            </g>
            <g className="arrival-carry">
              <path d="M 440 532 H 1080" /><circle cx="450" cy="545" r="3" />
              <text x="462" y="549">CARRYING FORWARD</text>
              <text className="arrival-carry-status" x="1080" y="549" textAnchor="end">NOTHING DROPPED</text>
            </g>
          </g>
          <g className="arrival-timeline">
            <path className="arrival-timeline-base" d="M 94 620 H 1106" />
            <path className="arrival-timeline-active" d="M 94 620 H 714" />
            {Array.from({ length: 13 }, (_, i) => <path className="arrival-timeline-tick" key={i} d={`M ${94+i*84.33} 614 V 626`} />)}
            <text x="94" y="648">09:00</text><text x="431" y="648" textAnchor="middle">12:00</text>
            <text x="768" y="648" textAnchor="middle">15:00</text><text x="1106" y="648" textAnchor="end">18:00</text>
            <g className="arrival-now-marker">
              <path d="M 714 605 V 633" /><circle cx="714" cy="620" r="5" />
              <text x="714" y="597" textAnchor="middle">14:30 NOW</text>
            </g>
          </g>
        </svg>
        <svg className="day-arrival-scene day-arrival-scene-mobile" viewBox="0 0 700 820" role="img" aria-label="Dokkit capture and day plan">
          <rect className="arrival-window" x="24" y="48" width="652" height="724" rx="16" />
          <path className="arrival-window-rule" d="M 24 112 H 676" />
          <g className="arrival-brand"><text x="54" y="88">DOKKIT</text><path d="M 137 74 V 94" /><text x="158" y="88">TODAY</text></g>
          <g className="arrival-top-readout"><text x="646" y="88" textAnchor="end">14:30 · LIVE DAY</text></g>
          <g className="arrival-capture">
            <text className="arrival-eyebrow" x="54" y="152">01 / CAPTURE</text>
            <text className="arrival-panel-title" x="54" y="184">Get it out of your head.</text>
            <rect className="arrival-input" x="54" y="202" width="592" height="42" rx="6" />
            <text className="arrival-input-prompt" x="72" y="228">What's on today?</text>
            <g className="arrival-capture-row capture-one"><circle cx="64" cy="278" r="4"/><text x="82" y="283">Finish the Harbour St quote</text><text className="arrival-row-meta" x="644" y="283" textAnchor="end">45m</text></g>
            <path className="arrival-row-rule" d="M 54 298 H 646"/>
            <g className="arrival-capture-row capture-two"><circle className="arrival-fixed-dot" cx="64" cy="326" r="4"/><text x="82" y="331">Site visit</text><text className="arrival-row-meta" x="644" y="331" textAnchor="end">9am</text></g>
            <path className="arrival-row-rule" d="M 54 346 H 646"/>
            <g className="arrival-capture-row capture-three"><circle cx="64" cy="374" r="4"/><text x="82" y="379">Invoice run</text><text className="arrival-row-meta" x="644" y="379" textAnchor="end">30m</text></g>
          </g>
          <g className="arrival-day">
            <text className="arrival-eyebrow" x="54" y="432">02 / FIT THE DAY</text>
            <text className="arrival-panel-title" x="54" y="464">A day with room to move.</text>
            <g className="arrival-capacity">
              <text x="646" y="432" textAnchor="end">1H 45M BOOKED / 3H 30M AVAILABLE</text>
              <rect x="54" y="482" width="592" height="4" rx="2"/>
              <rect className="arrival-capacity-fill" x="54" y="482" width="379" height="4" rx="2"/>
              <text className="arrival-capacity-spare" x="646" y="504" textAnchor="end">2H 15M SPARE</text>
            </g>
            <g className="arrival-period period-morning">
              <rect className="arrival-period-bg" x="54" y="520" width="592" height="42" rx="5"/>
              <text className="arrival-period-name" x="68" y="546">MORNING</text>
              <rect className="arrival-fixed-task" x="190" y="529" width="190" height="24" rx="4"/>
              <text className="arrival-fixed-label" x="202" y="545">SITE VISIT · 9AM · FIXED</text>
              <rect className="arrival-task" x="390" y="529" width="244" height="24" rx="4"/>
              <text className="arrival-task-label" x="402" y="545">Harbour St quote · 45m</text>
            </g>
            <g className="arrival-period period-midday">
              <rect className="arrival-period-bg" x="54" y="568" width="592" height="34" rx="5"/>
              <text className="arrival-period-name" x="68" y="590">MIDDAY</text>
              <path className="arrival-empty-line" d="M 190 585 H 630"/>
            </g>
            <g className="arrival-period period-afternoon">
              <rect className="arrival-period-bg" x="54" y="608" width="592" height="42" rx="5"/>
              <text className="arrival-period-name" x="68" y="634">AFTERNOON</text>
              <rect className="arrival-task arrival-task-secondary" x="190" y="617" width="156" height="24" rx="4"/>
              <text className="arrival-task-label" x="202" y="633">Invoice run</text>
            </g>
            <g className="arrival-period period-evening">
              <rect className="arrival-period-bg" x="54" y="656" width="592" height="34" rx="5"/>
              <text className="arrival-period-name" x="68" y="678">EVENING</text>
              <path className="arrival-empty-line" d="M 190 673 H 630"/>
            </g>
            <g className="arrival-carry"><path d="M 54 704 H 646"/><text x="54" y="726">CARRYING FORWARD</text><text className="arrival-carry-status" x="646" y="726" textAnchor="end">NOTHING DROPPED</text></g>
          </g>
        </svg>
      </div>
      <button className="day-arrival-skip" type="button" onClick={() => setVisible(false)}>
        Skip intro <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}
