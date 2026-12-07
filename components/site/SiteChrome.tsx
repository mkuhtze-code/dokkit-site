import Link from 'next/link';
import DokkitMark from './DokkitMark';

export function AppLink({
  children,
  className = 'btn btn-steel',
}: Readonly<{ children: React.ReactNode; className?: string }>) {
  return (
    <Link href="/app" className={className}>
      {children}
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-intro">
          <Link href="/" className="site-footer-brand">
            <DokkitMark />
            <span>Dokkit</span>
          </Link>
          <p>A day instrument that adapts around real work.</p>
        </div>
        <div className="footer-links" aria-label="Footer navigation">
          <div>
            <strong>Explore</strong>
            <Link href="/how-it-works">How it works</Link>
            <Link href="/features">Features</Link>
            <Link href="/about">About</Link>
            <Link href="/faq">FAQ</Link>
          </div>
          <div>
            <strong>Legal</strong>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
          <div>
            <strong>Help</strong>
            <a href="mailto:support@dokkit.space">support@dokkit.space</a>
            <AppLink className="footer-app-link">Try Dokkit</AppLink>
          </div>
        </div>
      </div>
      <p className="site-copyright">© {new Date().getFullYear()} Dokkit</p>
    </footer>
  );
}
