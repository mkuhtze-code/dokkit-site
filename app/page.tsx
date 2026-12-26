import HomeHero from '@/components/site/HomeHero';
import DayStory from '@/components/site/DayStory';
import DayShowcase from '@/components/site/DayShowcase';
import DayFacts from '@/components/site/DayFacts';
import HomePricing from '@/components/site/HomePricing';
import { PRICING_LIVE } from '@/config/pricing';
import './showcase.css';
import './home.css';

export default function Home() {
  return (
    <main id="main-content" className="day-page">
      <HomeHero />
      <DayStory />
      <DayShowcase />
      {PRICING_LIVE ? <HomePricing /> : null}
      <DayFacts />
    </main>
  );
}
