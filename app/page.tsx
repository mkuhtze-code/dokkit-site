import HomeHero from '@/components/site/HomeHero';
import DayStory from '@/components/site/DayStory';
import DayShowcase from '@/components/site/DayShowcase';
import DayFacts from '@/components/site/DayFacts';
import HomePricing from '@/components/site/HomePricing';
import { getPricingSetting } from '@/lib/pricing-setting';
import './showcase.css';
import './home.css';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const { live, pricing } = await getPricingSetting();

  return (
    <main id="main-content" className="day-page">
      <HomeHero />
      <DayStory />
      <DayShowcase />
      {live ? <HomePricing pricing={pricing} /> : null}
      <DayFacts />
    </main>
  );
}
