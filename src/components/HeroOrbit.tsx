import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import {
  MONTHS,
  WEEKDAYS,
  countdownParts,
  countdownText,
  formatLong,
  formatOrbit,
  pad,
  visitPath,
} from '../lib/marketDays';
import type { MarketDay } from '../lib/marketDays';
import gsap from 'gsap';
import { Magnet } from './reactbits/Magnet';
import { RiCalendarLine, RiNotification3Line } from '@remixicon/react';
import { Link } from 'react-router-dom';

const ORBIT_PHOTOS = [
  '/images/orbit-01.jpg',
  '/images/orbit-02.jpg',
  '/images/orbit-03.jpg',
  '/images/orbit-04.jpg',
  '/images/orbit-05.jpg',
  '/images/orbit-06.jpg',
  '/images/orbit-07.jpg',
  '/images/orbit-08.jpg',
  '/images/category-fresh-produce.jpg',
  '/images/category-cooked-food.jpg',
];

function useSmallScreen(): boolean {
  const [small, setSmall] = useState(
    () => window.matchMedia('(max-width: 640px)').matches,
  );
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const onChange = () => setSmall(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return small;
}

interface HeroOrbitProps {
  next: MarketDay;
  ringDays: MarketDay[];
  isToday: boolean;
  nowMs: number;
}

export function HeroOrbit({ next, ringDays, isToday, nowMs }: HeroOrbitProps) {
  const small = useSmallScreen();
  const [paused, setPaused] = useState(false);
  const resumeTimer = useRef<number | undefined>(undefined);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const tweens = useRef<gsap.core.Tween[]>([]);
  const count = small ? 8 : 10;
  const nd = new Date(next.display);
  const cd = countdownParts(next, nowMs);

  function onPointerDown() {
    setPaused(true);
    window.clearTimeout(resumeTimer.current);
  }
  function onPointerEnd(_event: PointerEvent) {
    resumeTimer.current = window.setTimeout(() => setPaused(false), 1500);
  }
  useEffect(() => () => window.clearTimeout(resumeTimer.current), []);

  /* GSAP drives the revolution: ring turns, cards counter-turn so every
     photo and date label stays upright. Content is visible without GSAP;
     reduced motion keeps the ring still. */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ring = stage.querySelector('.ring');
    const cards = stage.querySelectorAll('.orbit-card');
    const centreBits = stage.querySelectorAll('.centre > *');
    const ctx = gsap.context(() => {
      tweens.current = [
        gsap.to(ring, { rotation: 360, duration: 96, ease: 'none', repeat: -1 }),
        gsap.to(cards, { rotation: -360, duration: 96, ease: 'none', repeat: -1 }),
      ];
      gsap.from(centreBits, {
        opacity: 0,
        y: 22,
        filter: 'blur(8px)',
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
        delay: 0.15,
      });
      gsap.from(cards, {
        opacity: 0,
        scale: 0.7,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.07,
      });
    }, stage);
    return () => ctx.revert();
  }, [count]);

  useEffect(() => {
    tweens.current.forEach((tween) => (paused ? tween.pause() : tween.resume()));
  }, [paused]);

  return (
    <div className="hero" id="next">
      <div
        ref={stageRef}
        className={paused ? 'stage paused' : 'stage'}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
      >
        <div className="ring">
          {ringDays.slice(0, count).map((c, i) => (
            <Link
              key={c.display}
              className="orbit-item"
              to="/dates"
              style={{ '--a': `${-90 + (i * 360) / count}deg` } as CSSProperties}
              aria-label={`Market day ${formatLong(c.display)}, see upcoming dates`}
            >
              <span className="orbit-card">
                <img src={ORBIT_PHOTOS[i]} alt="" />
                <span className="orbit-label">
                  <span className="counter">{pad(i + 1)}</span>
                  <span>{formatOrbit(c.display)}</span>
                </span>
              </span>
            </Link>
          ))}
        </div>
        <div className="centre">
          <p className="today-label">{isToday ? 'Market day is today' : 'Next Market day is'}</p>
          <h1>
            <span>{WEEKDAYS[nd.getUTCDay()]} {nd.getUTCDate()}</span>
            <span>{MONTHS[nd.getUTCMonth()]} {nd.getUTCFullYear()}</span>
          </h1>
          <p
            className="countdown-numbers"
            role="timer"
            aria-label={countdownText(next, isToday, nowMs)}
          >
            <span>{pad(cd.d)}</span><span className="cd-sep">:</span>
            <span>{pad(cd.h)}</span><span className="cd-sep">:</span>
            <span>{pad(cd.m)}</span><span className="cd-sep">:</span>
            <span>{pad(cd.s)}</span>
          </p>
        </div>
      </div>
      <div className="hero-meta">
        <div className="hero-links">
          <Magnet><Link className="u-link" to="/dates">See dates<RiCalendarLine className="ri" size="1.1em" aria-hidden /></Link></Magnet>
          <Magnet><Link className="u-link" to={visitPath(next)}>Get notified<RiNotification3Line className="ri" size="1.1em" aria-hidden /></Link></Magnet>
        </div>
      </div>
    </div>
  );
}
