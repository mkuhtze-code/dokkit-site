import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Space_Mono } from 'next/font/google';
import { SiteFooter } from '@/components/site/SiteChrome';
import SiteHeader from '@/components/site/SiteHeader';
import CommandPalette from '@/components/site/CommandPalette';
import ScrollReveal from '@/components/site/ScrollReveal';
import LiveMotion from '@/components/site/LiveMotion';
import { getPricingSetting } from '@/lib/pricing-setting';
import './dokkit-tokens.css';
import './globals.css';
import './bar.css';
import './ring.css';
import './pages.css';
import './motion.css';
import './dynamics.css';

/** Runs before first paint. Sets data-motion only when scroll reveals can run. */
const MOTION_SCRIPT = `(function(){try{if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&!['/privacy','/terms'].some(function(p){return location.pathname===p||location.pathname.indexOf(p+'/')===0})){document.documentElement.dataset.motion='on'}}catch(e){}})();`;

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: ['500', '600'],
});
const spaceMono = Space_Mono({
  subsets: ['latin'],
  variable: '--font-space-mono',
  display: 'swap',
  weight: ['400', '700'],
});

export const metadata: Metadata = {
  title: { default: 'Dokkit — Know What Fits', template: '%s — Dokkit' },
  description:
    'Dokkit is the day for small trade firms—quotes, jobs, meetings, callbacks and follow-ups, captured in seconds from your phone and spread across the day without dropping the ball.',
  metadataBase: new URL('https://www.dokkit.space'),
  icons: {
    icon: [{ url: '/icon', type: 'image/png' }],
    apple: [{ url: '/apple-icon', type: 'image/png' }],
  },
  manifest: '/manifest.json',
  openGraph: {
    title: 'Dokkit — Know What Fits',
    description: 'Capture the day in seconds from your phone. See what fits and keep every job, callback and follow-up on track.',
    url: '/',
    siteName: 'Dokkit',
    locale: 'en_NZ',
    type: 'website',
    images: [{ url: '/dokkit-mark.png', width: 512, height: 512, alt: 'Dokkit' }],
  },
  twitter: {
    card: 'summary',
    title: 'Dokkit — Know What Fits',
    description: 'The day for small trade firms—captured in seconds, spread across the day without dropping the ball.',
    images: ['/dokkit-mark.png'],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#05070f',
};

export const dynamic = 'force-dynamic';

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { live } = await getPricingSetting();

  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} ${spaceMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_SCRIPT }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader pricingLive={live} />
        {children}
        <SiteFooter pricingLive={live} />
        <CommandPalette pricingLive={live} />
        <ScrollReveal />
        <LiveMotion />
      </body>
    </html>
  );
}
