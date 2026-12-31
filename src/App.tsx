import { useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { HeroOrbit } from './components/HeroOrbit';
import { Statement } from './components/Statement';
import { DatesIndex } from './components/DatesIndex';
import { Calendar } from './components/Calendar';
import { Categories } from './components/Categories';
import { Explainer } from './components/Explainer';
import { Reminder } from './components/Reminder';
import { Footer } from './components/Footer';
import { lagosToday, upcoming } from './lib/marketDays';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  /* Editorial scroll reveals. gsap.from only, so content is fully
     visible if GSAP never runs; skipped for reduced motion. */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.utils
        .toArray<HTMLElement>('.date-row, .cat, .seq li, .cal-grid, .remind-grid, footer .f-date, footer .f-cols > div')
        .forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: 26,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          });
        });
    });
    return () => ctx.revert();
  }, []);

  const today = lagosToday(nowMs);
  const list = useMemo(() => upcoming(11, today), [today]);
  const next = list[0]!;
  const isToday = next.display === today;

  return (
    <>
      <Header nowMs={nowMs} />
      <main>
        <HeroOrbit next={next} ringDays={list.slice(1)} isToday={isToday} nowMs={nowMs} />
        <Statement />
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
