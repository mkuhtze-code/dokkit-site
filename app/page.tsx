import HomeHero from '@/components/site/HomeHero';
import DayStory from '@/components/site/DayStory';
import DayShowcase from '@/components/site/DayShowcase';
import DayFacts from '@/components/site/DayFacts';
import './showcase.css';
import './home.css';

export default function Home() {
  return (
    <main id="main-content" className="day-page">
      <HomeHero />
      <DayStory />
      <DayShowcase />
      <DayFacts />
    </main>
  );
}
