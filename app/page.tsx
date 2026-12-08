import DayProvider from '@/components/site/DayContext';
import DayArrival from '@/components/site/DayArrival';
import DokkitExperience from '@/components/site/DokkitExperience';
import './landing.css';
import './day-instrument.css';
import './day-flow.css';
import './experience.css';

export default function Home() {
  return (
    <DayProvider>
      <DayArrival />
      <DokkitExperience />
    </DayProvider>
  );
}
