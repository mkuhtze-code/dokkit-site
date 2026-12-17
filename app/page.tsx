import HomeHero from '@/components/site/HomeHero';
import DayStory from '@/components/site/DayStory';
import DayFacts from '@/components/site/DayFacts';
import './showcase.css';
import './home.css';

export default function Home() {
  return (
    <main className="day-page">
      <HomeHero />
      <DayStory />
      <DayFacts />
    </main>
  );
}
