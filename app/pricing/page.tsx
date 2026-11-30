import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Pricing',
  robots: { index: false, follow: false },
};

/** Pricing is temporarily hidden from the public site. */
export default function PricingPage() {
  redirect('/faq');
}
