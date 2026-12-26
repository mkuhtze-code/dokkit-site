import Link from 'next/link';
import DokkitMark from './DokkitMark';

export function AppLink({
  children,
  className = 'btn btn-steel',
  onClick,
}: Readonly<{ children: React.ReactNode; className?: string; onClick?: () => void }>) {
  return (
    <Link href="/app" className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

export function SiteFooter({ pricingLive = false }: { pricingLive?: boolean }) {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-intro" data-reveal>
          <Link href="/" className="site-footer-brand">
            <DokkitMark />
            <span>Dokkit</span>
          </Link>
          <p>The day for small trade firms. Quotes, jobs, meetings, callbacks and follow-ups—captured in seconds and spread across the day without dropping the ball.</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <div className="footer-col" data-reveal="small" data-reveal-delay="60">
            <strong>Explore</strong>
            <Link href="/how-it-works">How it works</Link>
            <Link href="/features">Features</Link>
            <Link href="/about">About</Link>
            <Link href="/faq">FAQ</Link>
            {pricingLive ? <Link href="/pricing">Pricing</Link> : null}
          </div>
          <div className="footer-col" data-reveal="small" data-reveal-delay="120">
            <strong>Legal</strong>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
          <div className="footer-col footer-col--help" data-reveal="small" data-reveal-delay="180">
            <strong>Help</strong>
            <Link href="/help/tutorials">Tutorials</Link>
            <Link href="/faq">FAQ</Link>
            <Link href="/contact">Contact / feedback</Link>
            <a href="mailto:support@dokkit.space">support@dokkit.space</a>
            <AppLink className="btn btn-steel footer-cta">Try Dokkit</AppLink>
          </div>
        </nav>
      </div>
      <div className="site-copyright">
        <span>© {new Date().getFullYear()} Dokkit</span>
        <span>The day, sorted for small trade firms.</span>
      </div>
    </footer>
  );
}
