import Link from 'next/link';
import { AppLink } from './SiteChrome';
import { AndroidDownloadLink, AndroidInstallNote } from './AndroidDownload';

type IndexItem = { href: string; label: string };

export function PageShell({
  index,
  label,
  title,
  lead,
  indexItems,
  children,
}: Readonly<{
  index: string;
  label: string;
  title: React.ReactNode;
  lead: string;
  indexItems?: IndexItem[];
  children: React.ReactNode;
}>) {
  return (
    <main id="main-content" className="pg">
      <header className="pg-hero">
        <div className="pg-hero-grid">
          <p className="pg-eyebrow pg-enter">
            <span>{index}</span>
            {label}
          </p>
          <h1 className="pg-title pg-enter">{title}</h1>
          <p className="pg-lead pg-enter">{lead}</p>
          {indexItems?.length ? (
            <nav className="pg-index pg-enter" aria-label="On this page">
              {indexItems.map((item, position) => (
                <Link href={item.href} key={item.href}>
                  <span>{String(position + 1).padStart(2, '0')}</span>
                  {item.label}
                </Link>
              ))}
            </nav>
          ) : null}
        </div>
      </header>

      <div className="pg-body">{children}</div>

      <PageCta />
    </main>
  );
}

export function PageCta({
  title = 'Start with the day you have.',
  copy = 'Capture the day in seconds from your phone. See what fits. Let the plan stay honest as the day changes.',
}: Readonly<{ title?: string; copy?: string }>) {
  return (
    <section className="pg-cta close-band">
      <div className="pg-cta-inner">
        <p className="pg-eyebrow" data-reveal="small">
          <span>→</span>
          The first day
        </p>
        <h2 data-reveal data-reveal-delay="50">{title}</h2>
        <p data-reveal data-reveal-delay="100">{copy}</p>
        <div className="pg-cta-actions" data-reveal data-reveal-delay="150">
          <AppLink className="btn btn-steel">Try Dokkit</AppLink>
          <AndroidDownloadLink className="btn android-download" />
          <Link href="/how-it-works" className="btn btn-ghost">
            See how it works
          </Link>
        </div>
        <AndroidInstallNote />
      </div>
    </section>
  );
}
