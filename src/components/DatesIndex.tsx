import { BlurText } from './reactbits/BlurText';
import type { MouseEvent } from 'react';
import {
  DAY_MS,
  formatLong,
  formatShort,
  icsFilename,
  icsFor,
  pad,
  visitPath,
} from '../lib/marketDays';
import type { MarketDay } from '../lib/marketDays';
import { RiArrowRightUpLine, RiNotification3Line } from '@remixicon/react';
import { Link } from 'react-router-dom';

function downloadIcs(event: MouseEvent, day: MarketDay) {
  event.preventDefault();
  const blob = new Blob([icsFor(day)], { type: 'text/calendar' });
  const url = URL.createObjectURL(blob);
  const tmp = document.createElement('a');
  tmp.href = url;
  tmp.download = icsFilename(day);
  document.body.appendChild(tmp);
  tmp.click();
  tmp.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

interface DatesIndexProps {
  days: MarketDay[];
  today: number;
  isToday: boolean;
}

export function DatesIndex({ days, today, isToday }: DatesIndexProps) {
  return (
    <section id="dates">
      <div className="sec-head"><BlurText text={"Upcoming\nmarket days"} /></div>
      <div>
        {days.map((c, i) => {
          const diffDays = Math.round((c.display - today) / DAY_MS);
          const when =
            diffDays === 0 ? 'Today' : diffDays === 1 ? 'Tomorrow' : `In ${diffDays} days`;
          return (
            <div className="date-row" key={c.display}>
              <span className="counter idx">{pad(i + 1)}</span>
              <div>
                <div className="date-main">{formatShort(c.display)}</div>
                <div className="date-meta">
                  {i === 0 && (
                    <>
                      <span className="next-tag">{isToday ? 'Today' : 'Next'}</span>
                      {' · '}
                    </>
                  )}
                  {when} · Opens 8:00 AM
                  {c.shifted &&
                    ` · Shifted from Sunday ${formatShort(c.underlying).split(' ').slice(1).join(' ')}`}
                </div>
              </div>
              <div className="date-actions">
                <a
                  className="u-link"
                  href="#"
                  aria-label={`Add ${formatLong(c.display)} to calendar`}
                  onClick={(event) => downloadIcs(event, c)}
                >
                  Add to calendar<RiArrowRightUpLine className="ri" size="1.1em" aria-hidden />
                </a>
                <Link
                  className="u-link"
                  to={visitPath(c)}
                  aria-label={`Get notified before ${formatLong(c.display)}`}
                >
                  Get notified<RiNotification3Line className="ri" size="1.1em" aria-hidden />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
