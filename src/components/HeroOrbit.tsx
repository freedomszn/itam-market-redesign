import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import {
  MONTHS,
  WEEKDAYS,
  countdownText,
  formatLong,
  formatOrbit,
  pad,
} from '../lib/marketDays';
import type { MarketDay } from '../lib/marketDays';

const ORBIT_PHOTOS = [
  '/images/orbit-01.jpg',
  '/images/orbit-02.jpg',
  '/images/orbit-03.jpg',
  '/images/orbit-04.jpg',
  '/images/orbit-05.jpg',
  '/images/orbit-06.jpg',
  '/images/orbit-07.jpg',
  '/images/orbit-08.jpg',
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
  const count = small ? 6 : 8;
  const nd = new Date(next.display);

  function onPointerDown() {
    setPaused(true);
    window.clearTimeout(resumeTimer.current);
  }
  function onPointerEnd(_event: PointerEvent) {
    resumeTimer.current = window.setTimeout(() => setPaused(false), 1500);
  }
  useEffect(() => () => window.clearTimeout(resumeTimer.current), []);

  return (
    <div className="hero" id="next">
      <div
        className={paused ? 'stage paused' : 'stage'}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
      >
        <div className="ring">
          {ringDays.slice(0, count).map((c, i) => (
            <a
              key={c.display}
              className="orbit-item"
              href="#dates"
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
            </a>
          ))}
        </div>
        <div className="centre">
          <p className="today-label">{isToday ? 'Market day is today' : 'Next Market day'}</p>
          <h1>
            <span>{WEEKDAYS[nd.getUTCDay()]} {nd.getUTCDate()}</span>
            <span>{MONTHS[nd.getUTCMonth()]} {nd.getUTCFullYear()}</span>
          </h1>
          <p className="next-line">Opens 8:00 AM</p>
        </div>
      </div>
      <div className="hero-meta">
        <p className="countdown" aria-live="off">
          {countdownText(next, isToday, nowMs)}
        </p>
        <div className="hero-links">
          <a className="u-link" href="#dates">See dates</a>
          <a className="u-link" href="#notified">Get notified</a>
        </div>
      </div>
    </div>
  );
}
