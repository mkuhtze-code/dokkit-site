import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageShell } from '@/components/site/PageShell';
import {
  getTutorial,
  getTutorialNeighbours,
  tutorialSlugs,
  tutorials,
} from '@/components/site/tutorials';
import '../../help.css';

type TutorialPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return tutorialSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: TutorialPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tutorial = getTutorial(slug);
  if (!tutorial) return { title: 'Tutorial not found' };
  return {
    title: `${tutorial.title} — Tutorials`,
    description: tutorial.promise,
  };
}

export default async function TutorialPage({ params }: TutorialPageProps) {
  const { slug } = await params;
  const tutorial = getTutorial(slug);
  if (!tutorial) notFound();

  const { previous, next } = getTutorialNeighbours(slug);

  return (
    <PageShell
      index={tutorial.number}
      label={`Tutorial ${tutorial.number} of ${String(tutorials.length).padStart(2, '0')}`}
      title={tutorial.title}
      lead={tutorial.promise}
      indexItems={[
        { href: '#walkthrough', label: 'The walkthrough' },
        { href: '#try', label: 'Try it in Dokkit' },
        { href: '/help/tutorials', label: 'All tutorials' },
      ]}
    >
      <p className="pg-note tut-when" data-reveal="small">
        <b>When you’d use this</b>
        <span>{tutorial.when}</span>
      </p>

      <p className="tut-intro" data-reveal>
        {tutorial.intro}
      </p>

      <div className="tut-layout">
        <section id="walkthrough" aria-label="Walkthrough steps">
          <ol className="tut-steps">
            {tutorial.steps.map((step, index) => (
              <li
                className="tut-step"
                key={step.title}
                data-reveal
                data-reveal-delay={String(Math.min(index, 3) * 50)}
              >
                <span className="tut-step-no" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h2>
                    <span className="tut-step-hidden">Step {index + 1}: </span>
                    {step.title}
                  </h2>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <aside className="tut-aside" aria-label="Try it and visual guide">
          <div className="tut-cta" id="try" data-reveal="card">
            <p className="tut-cta-kicker">Try it in Dokkit</p>
            <h2>Ready to do it for real?</h2>
            <p>
              This opens the matching screen in the Dokkit app. Sign in and follow the same steps
              with your own day.
            </p>
            <a href={tutorial.appHref} className="btn btn-steel">
              {tutorial.appLabel}
            </a>
          </div>

          {tutorial.visuals.map((visual, index) => (
            <figure
              className="tut-visual"
              key={visual.src}
              data-reveal="device"
              data-reveal-delay={String(index * 90)}
            >
              <div className="tut-visual-frame">
                <Image
                  src={visual.src}
                  alt={visual.alt}
                  width={visual.width}
                  height={visual.height}
                  sizes="(min-width: 960px) 360px, 90vw"
                />
              </div>
              <figcaption>{visual.caption}</figcaption>
            </figure>
          ))}

          {tutorial.statusLines?.length ? (
            <ul className="tut-status" aria-label="What the status line says">
              {tutorial.statusLines.map((item) => (
                <li key={item.line}>
                  <code>{item.line}</code>
                  <span>{item.meaning}</span>
                </li>
              ))}
            </ul>
          ) : null}

          <p className="pg-note tut-tip">
            <b>Tip</b>
            <span>{tutorial.tip}</span>
          </p>
        </aside>
      </div>

      <nav className="tut-next" aria-label="More tutorials">
        {previous ? (
          <Link href={`/help/tutorials/${previous.slug}`}>
            <small>← Previous</small>
            <strong>{previous.title}</strong>
          </Link>
        ) : (
          <Link href="/help/tutorials">
            <small>← All tutorials</small>
            <strong>See the other five walkthroughs</strong>
          </Link>
        )}
        {next ? (
          <Link href={`/help/tutorials/${next.slug}`} className="tut-next-forward">
            <small>Next →</small>
            <strong>{next.title}</strong>
          </Link>
        ) : (
          <Link href="/contact" className="tut-next-forward">
            <small>Still stuck? →</small>
            <strong>Send us a message</strong>
          </Link>
        )}
      </nav>
    </PageShell>
  );
}
