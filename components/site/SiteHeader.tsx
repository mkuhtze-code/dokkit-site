import DayBar from './DayBar';

/** The shared site bar, mounted once in the root layout for every page. */
export default function SiteHeader({ pricingLive = false }: { pricingLive?: boolean }) {
  return <DayBar pricingLive={pricingLive} />;
}
