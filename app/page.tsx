import Link from 'next/link';
import type { ReactNode } from 'react';
import DayProvider from '@/components/site/DayContext';
import DayConsole from '@/components/site/DayConsole';
import DayClose from '@/components/site/DayClose';
import ReshuffleDemo from '@/components/site/ReshuffleDemo';
import ThinkingDemo from '@/components/site/ThinkingDemo';
import JobsSnapshot from '@/components/site/JobsSnapshot';
import MeetingsSnapshot from '@/components/site/MeetingsSnapshot';
import TravelSnapshot from '@/components/site/TravelSnapshot';
import PatternsSnapshot from '@/components/site/PatternsSnapshot';
import FaqList from '@/components/site/FaqList';
import DokkitMark from '@/components/site/DokkitMark';
import DayArrival from '@/components/site/DayArrival';
import DaySpineProgress from '@/components/site/DaySpineProgress';
import DayStorySequence from '@/components/site/DayStorySequence';
import DayHud from '@/components/site/DayHud';
import DayFlow from '@/components/site/DayFlow';
import Magnetic from '@/components/site/Magnetic';
import Tilt from '@/components/site/Tilt';
import { AppLink } from '@/components/site/SiteChrome';
import './landing.css';
import './day-instrument.css';
import './day-flow.css';

const steps = [
  'Get the work out of your head.',
  'See what still fits the day you have.',
  'Check reality—not the plan you hoped for.',
  'Dokkit learns, so the next day is more honest.',
];

function Moment({
  id,
  time,
  children,
}: Readonly<{ id?: string; time: string; children: ReactNode }>) {
  return (
    <section className="moment" id={id}>
      <p className="moment-time mono" aria-hidden="true">
        {time}
      </p>
      <div className="moment-body">
        <p className="moment-stamp mono" aria-hidden="true">
          {time}
        </p>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <DayProvider>
      <DayArrival />
      <main className="day-page">
        <DayFlow />
        <DayHud />
        <section className="day-hero">
          <div className="day-hero-inner">
            <p className="eyebrow">A thinking tool for real work</p>
            <h1>
              <span className="hero-line">
                <span>What&apos;s on</span>
              </span>{' '}
              <span className="hero-line">
                <span>today?</span>
              </span>
            </h1>
            <p className="section-lead">
              You don&apos;t need to do more. You need to know what fits. Put the day in the
              way it sounds in your head—Dokkit holds it, and tells you what still fits.
            </p>
            <DayConsole />
            <p className="hero-jump">
              <a href="#how-it-works">Or see how it adapts ↓</a>
            </p>
          </div>
        </section>

        <div className="day-spine">
          <DaySpineProgress />
          <Moment time="07:30">
            <p className="eyebrow">The problem</p>
            <h2>
              Most tools manage tasks.
              <br />
              None of them understand how work unfolds.
            </h2>
            <p>
              A list can look manageable until the day shifts around it. The hard part is
              not keeping a list. It is having a tool that reflects the work, commitments,
              changes and decisions that shape the day.
            </p>
          </Moment>

          <DayStorySequence />

          <Moment time="09:15">
            <p className="eyebrow">Adapts</p>
            <h2>Your day changes. Dokkit changes with it.</h2>
            <p>
              Add something new. Finish something early. Run out of time. Change your
              priorities. Dokkit adjusts the plan around what actually happened—carrying
              forward the work that usually moves, and leaving same-day anchors where they
              belong.
            </p>
            <Tilt className="demo-card">
              <ReshuffleDemo />
            </Tilt>
            <div className="moment-cta">
              <Magnetic>
                <AppLink>Try Dokkit</AppLink>
              </Magnetic>
            </div>
          </Moment>

          <Moment id="how-it-works" time="10:20">
            <p className="eyebrow">How it works</p>
            <h2>Less holding. Clearer fit. Quiet learning.</h2>
            <ol className="steps-list">
              {steps.map((step, index) => (
                <li key={step}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {step}
                </li>
              ))}
            </ol>
            <Link href="/how-it-works" className="text-link">
              See how Dokkit adapts around your work
            </Link>
          </Moment>

          <Moment time="12:40">
            <p className="eyebrow">Remembers</p>
            <h2>Dokkit remembers what your work is actually like.</h2>
            <p>
              The more you use Dokkit, the less you have to explain. It remembers how long
              things tend to take, what gets carried forward, and the patterns that emerge
              in the way you work—even when you didn&apos;t put a time on every task.
            </p>
            <Tilt className="demo-card">
              <ThinkingDemo />
            </Tilt>
          </Moment>

          <Moment id="lenses" time="15:05">
            <p className="eyebrow">The lenses</p>
            <p className="moment-lead">
              Four views over the same day. Not four products to maintain.
            </p>
            <div className="lens-grid">
              <Tilt tag="article" className="lens-card">
                <h3>Work doesn&apos;t arrive in neat little boxes.</h3>
                <p>
                  A job is a lens over the same tasks you already have—what&apos;s open,
                  what&apos;s on today, and what still needs time—without turning your day
                  into a project-management exercise.
                </p>
                <JobsSnapshot />
              </Tilt>
              <Tilt tag="article" className="lens-card">
                <h3>The conversation stays with the work.</h3>
                <p>
                  A meeting is time with people—often about a job, often at a place.
                  Capture what was said, decided and still needs doing, without spinning up
                  another system of record.
                </p>
                <MeetingsSnapshot />
              </Tilt>
              <Tilt tag="article" className="lens-card">
                <h3>The same tool follows you when the day changes shape.</h3>
                <p>
                  When you are on the road, tasks, locations, routes and plans still belong
                  together. Dokkit adapts with the circumstances, so a change of place does
                  not mean starting your thinking again.
                </p>
                <TravelSnapshot />
              </Tilt>
              <Tilt tag="article" className="lens-card">
                <h3>A clearer picture of how you work.</h3>
                <p>
                  Not a report card. Quiet signals—what tends to carry, how estimates land,
                  work that repeats—so the next plan is a little closer to how you actually
                  work.
                </p>
                <PatternsSnapshot />
              </Tilt>
            </div>
          </Moment>

          <Moment time="16:20">
            <div className="split-section">
              <div>
                <p className="eyebrow">Alongside the calendar you already use</p>
                <h2>
                  Fixed time is real. The rest of the day still needs a plan that can move.
                </h2>
                <p>
                  Dokkit is built to respect commitments you already have—site visits,
                  calls, anything that does not slide. Full calendar sync is on the roadmap;
                  until then you still get a clear picture of the work that has to fit
                  around what is fixed.
                </p>
              </div>
              <Tilt className="quiet-card">
                <span className="mono">09:30</span>
                <strong>Site visit</strong>
                <span className="mono">11:15</span>
                <strong>Client call</strong>
                <p>The work around fixed time—not a second calendar to maintain.</p>
              </Tilt>
            </div>
          </Moment>

          <Moment time="17:30">
            <p className="eyebrow eyebrow-with-mark">
              <DokkitMark decorative />
              Built differently
            </p>
            <h2>The tool should fit the work — not the other way around.</h2>
            <p>
              Dokkit does not judge you against a rigid system. Its language reflects a
              different relationship: plans can change, work can carry forward, and what
              happened is useful information.
            </p>
            <div className="reframe-list">
              <div className="reframe-row">
                <span className="reframe-old">Overdue</span>
                <span className="reframe-arrow" aria-hidden="true">
                  →
                </span>
                <span className="reframe-new">Carrying forward</span>
              </div>
              <div className="reframe-row">
                <span className="reframe-old">Inbox</span>
                <span className="reframe-arrow" aria-hidden="true">
                  →
                </span>
                <span className="reframe-new">Capture</span>
              </div>
              <div className="reframe-row">
                <span className="reframe-old">Failure</span>
                <span className="reframe-arrow" aria-hidden="true">
                  →
                </span>
                <span className="reframe-new">Information</span>
              </div>
              <div className="reframe-row">
                <span className="reframe-old">Rigid plan</span>
                <span className="reframe-arrow" aria-hidden="true">
                  →
                </span>
                <span className="reframe-new">Living plan</span>
              </div>
            </div>
          </Moment>

          <Moment time="18:10">
            <p className="eyebrow">Who it is for</p>
            <h2>Built for days that don&apos;t go to plan.</h2>
            <p>
              Dokkit is especially useful for tradespeople, contractors, field workers,
              service businesses and independent operators—anyone whose workday changes
              constantly. It is for people doing real work in the real world.
            </p>
            <div className="origin-note">
              <p className="eyebrow">Origin</p>
              <h3>Built because I needed it.</h3>
              <p>
                Dokkit began with days that changed shape by the hour. A paper list could
                remember the work, but it could not say what still fit, what needed to wait,
                or what real experience had already taught.
              </p>
            </div>
          </Moment>

          <Moment time="19:00">
            <p className="eyebrow">Questions</p>
            <h2>Straight answers.</h2>
            <FaqList />
            <Link href="/faq" className="text-link">
              Read all questions about Dokkit
            </Link>
          </Moment>
        </div>

        <DayClose />
      </main>
    </DayProvider>
  );
}
