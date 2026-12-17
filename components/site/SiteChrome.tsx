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

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-intro" data-reveal>
          <Link href="/" className="site-footer-brand">
            <DokkitMark />
            <span>Dokkit</span>
          </Link>
          <p>A day instrument that adapts around real work. Fixed time holds, flexible work finds room, and what does not fit carries with a reason.</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <div className="footer-col" data-reveal="small" data-reveal-delay="60">
            <strong>Explore</strong>
            <Link href="/how-it-works">How it works</Link>
            <Link href="/features">Features</Link>
            <Link href="/about">About</Link>
            <Link href="/faq">FAQ</Link>
          </div>
          <div className="footer-col" data-reveal="small" data-reveal-delay="120">
            <strong>Legal</strong>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
          <div className="footer-col footer-col--help" data-reveal="small" data-reveal-delay="180">
            <strong>Help</strong>
            <a href="mailto:support@dokkit.space">support@dokkit.space</a>
            <AppLink className="btn btn-steel footer-cta">Try Dokkit</AppLink>
          </div>
        </nav>
      </div>
      <div className="site-copyright">
        <span>© {new Date().getFullYear()} Dokkit</span>
        <span>A day instrument for real work.</span>
      </div>
    </footer>
  );
}
