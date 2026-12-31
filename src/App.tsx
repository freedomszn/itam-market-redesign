import { useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { HeroOrbit } from './components/HeroOrbit';
import { DatesIndex } from './components/DatesIndex';
import { Calendar } from './components/Calendar';
import { Categories } from './components/Categories';
import { Explainer } from './components/Explainer';
import { Reminder } from './components/Reminder';
import { Footer } from './components/Footer';
import { lagosToday, upcoming } from './lib/marketDays';

export default function App() {
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const today = lagosToday(nowMs);
  const list = useMemo(() => upcoming(9, today), [today]);
  const next = list[0]!;
  const isToday = next.display === today;

  return (
    <>
      <Header nowMs={nowMs} />
      <main>
        <HeroOrbit next={next} ringDays={list.slice(1)} isToday={isToday} nowMs={nowMs} />
        <DatesIndex days={list.slice(0, 8)} today={today} isToday={isToday} />
        <Calendar today={today} />
        <Categories />
        <Explainer />
        <Reminder />
      </main>
      <Footer next={next} isToday={isToday} />
    </>
  );
}
