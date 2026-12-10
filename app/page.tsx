import DayProvider from '@/components/site/DayContext';
import DayStage from '@/components/site/DayStage';
import DayFacts from '@/components/site/DayFacts';
import CommandPalette from '@/components/site/CommandPalette';
import './day.css';

export default function Home() {
  return (
    <>
      <DayProvider>
        <main className="day-page">
          <DayStage />
        </main>
        <CommandPalette />
      </DayProvider>
      <DayFacts />
    </>
  );
}
