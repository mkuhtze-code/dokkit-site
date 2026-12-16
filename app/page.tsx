import DayProvider from '@/components/site/DayContext';
import DayStage from '@/components/site/DayStage';
import DayFacts from '@/components/site/DayFacts';
import './day.css';
import './showcase.css';

export default function Home() {
  return (
    <DayProvider>
      <main className="day-page">
        <DayStage />
        <DayFacts />
      </main>
    </DayProvider>
  );
}
