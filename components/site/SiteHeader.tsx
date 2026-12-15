'use client';

import { usePathname } from 'next/navigation';
import DayBar from './DayBar';

/** The shared site bar. The homepage mounts the same bar inside the day stage. */
export default function SiteHeader() {
  const pathname = usePathname();
  if (pathname === '/') return null;
  return <DayBar />;
}
