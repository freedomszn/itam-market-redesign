import { BlurText } from './reactbits/BlurText';
import { useState } from 'react';
import { MONTHS, marketDaysInMonth } from '../lib/marketDays';
import { RiArrowLeftLine, RiArrowRightLine } from '@remixicon/react';

interface CalendarProps {
  today: number;
}

export function Calendar({ today }: CalendarProps) {
  const td = new Date(today);
  const [view, setView] = useState({ year: td.getUTCFullYear(), month: td.getUTCMonth() });
  const [dir, setDir] = useState(0);

  function move(delta: number) {
    setDir(delta);
    setView(({ year, month }) => {
      const next = new Date(Date.UTC(year, month + delta, 1));
      return { year: next.getUTCFullYear(), month: next.getUTCMonth() };
    });
  }

  const { year, month } = view;
  const first = new Date(Date.UTC(year, month, 1));
  const lead = (first.getUTCDay() + 6) % 7;
  const daysIn = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const prevDays = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const markets = marketDaysInMonth(year, month);

  const cells: { n: number; dim: boolean }[] = [];
  for (let i = lead - 1; i >= 0; i--) cells.push({ n: prevDays - i, dim: true });
  for (let d = 1; d <= daysIn; d++) cells.push({ n: d, dim: false });
  while (cells.length % 7) cells.push({ n: cells.length - lead - daysIn + 1, dim: true });

  return (
    <section id="calendar">
      <div className="sec-head"><BlurText text="Calendar" /></div>
      <div className="cal-top">
        <h3 className="cal-month" key={`${year}-${month}`}>{MONTHS[month]} {year}</h3>
        <div className="cal-nav">
          <button type="button" onClick={() => move(-1)}><RiArrowLeftLine className="ri" size="1.1em" aria-hidden />Previous month</button>
          <button
            type="button"
            onClick={() => setView({ year: td.getUTCFullYear(), month: td.getUTCMonth() })}
          >
            Today
          </button>
          <button type="button" onClick={() => move(1)}>Next month<RiArrowRightLine className="ri" size="1.1em" aria-hidden /></button>
        </div>
      </div>
      <div className={dir < 0 ? 'cal-grid cal-in-left' : 'cal-grid cal-in-right'} key={`${year}-${month}`} role="grid" aria-label="Market day calendar">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
          <div className="dow" key={d}>{d}</div>
        ))}
        {cells.map((cell, i) => {
          if (cell.dim) {
            return <div className="dim" key={i}>{cell.n}</div>;
          }
          const isMarket = markets.has(cell.n);
          const isTodayCell =
            td.getUTCFullYear() === year && td.getUTCMonth() === month && td.getUTCDate() === cell.n;
          const classes = [isMarket ? 'market' : '', isTodayCell ? 'today' : '']
            .filter(Boolean)
            .join(' ');
          return (
            <div
              key={i}
              className={classes || undefined}
              aria-label={isMarket ? `${cell.n} ${MONTHS[month]}, market day` : undefined}
            >
              {cell.n}
              {isMarket && <span className="dot" />}
            </div>
          );
        })}
      </div>
      <div className="legend">
        <span><span className="sw" />Market day, opens 8:00 AM</span>
        <span><span className="sw today-sw" />Today</span>
      </div>
    </section>
  );
}
