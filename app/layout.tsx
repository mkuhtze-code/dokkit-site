import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Space_Mono } from 'next/font/google';
import { SiteFooter } from '@/components/site/SiteChrome';
import SiteMasthead from '@/components/site/SiteMasthead';
import DayTransitions from '@/components/site/DayTransitions';
import './globals.css';
import './handoff.css';
import './masthead.css';
import './day-arrival.css';
import './cinematic-arrival.css';
import './day-story.css';
import './experience-motion.css';
import './pages.css';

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
    'Dokkit is a day instrument for real work—capture the mess, see what fits Today, and learn from what actually happened.',
  metadataBase: new URL('https://dokkit.space'),
  icons: {
    icon: [{ url: '/icon', type: 'image/png' }],
    apple: [{ url: '/apple-icon', type: 'image/png' }],
  },
  manifest: '/manifest.json',
  openGraph: {
    title: 'Dokkit — Know What Fits',
    description: 'A day instrument that shows what fits—and learns from what actually happened.',
    url: '/',
    siteName: 'Dokkit',
    locale: 'en_NZ',
    type: 'website',
    images: [{ url: '/dokkit-mark.png', width: 512, height: 512, alt: 'Dokkit' }],
  },
  twitter: {
    card: 'summary',
    title: 'Dokkit — Know What Fits',
    description: 'A day instrument for real work—not another list.',
    images: ['/dokkit-mark.png'],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#f1efe6',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} ${spaceMono.variable}`}>
      <body>
        <SiteMasthead />
        {children}
        <SiteFooter />
        <DayTransitions />
      </body>
    </html>
  );
}
