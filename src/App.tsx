import { useEffect, useMemo, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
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
import { HOW_IT_WORKS_HASH, scrollToHowItWorks } from './lib/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TITLES: Record<string, string> = {
  '/': 'Itam Market',
  '/dates': 'Dates — Itam Market',
  '/categories': 'Categories — Itam Market',
  '/visit': 'Get notified — Itam Market',
};

export default function App() {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    document.title = TITLES[pathname] ?? 'Itam Market';
    if (pathname === '/' && hash === HOW_IT_WORKS_HASH) {
      /* Land on the explainer (from another page or the old route). */
      requestAnimationFrame(() => scrollToHowItWorks('instant' as ScrollBehavior));
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  /* Editorial scroll reveals per page. gsap.from only, so content is
     fully visible if GSAP never runs; skipped for reduced motion. */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.utils
        .toArray<HTMLElement>('.date-row, .cat, .rot > div, .rot-close, .cal-grid, .remind-grid, footer .f-date')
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
  }, [pathname]);

  const today = lagosToday(nowMs);
  const list = useMemo(() => upcoming(11, today), [today]);
  const next = list[0]!;
  const isToday = next.display === today;

  return (
    <>
      <Header nowMs={nowMs} />
      <main>
        <Routes>
          <Route path="/" element={<><HeroOrbit next={next} ringDays={list.slice(1)} isToday={isToday} nowMs={nowMs} /><Statement /><Explainer /></>} />
          <Route path="/dates" element={<><DatesIndex days={list.slice(0, 8)} today={today} isToday={isToday} /><Calendar today={today} /></>} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/how-it-works" element={<Navigate to="/#how-it-works" replace />} />
          <Route path="/visit" element={<Reminder />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer next={next} isToday={isToday} />
    </>
  );
}
