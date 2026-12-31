import { MONTHS, WEEKDAYS } from '../lib/marketDays';
import type { MarketDay } from '../lib/marketDays';
import { RiArrowUpLine, RiNotification3Line } from '@remixicon/react';

interface FooterProps {
  next: MarketDay;
  isToday: boolean;
}

export function Footer({ next, isToday }: FooterProps) {
  const nd = new Date(next.display);
  return (
    <footer>
      <p className="f-brand"><img src="/logo-cream.png" alt="Itam Market" /></p>
      <p className="f-kicker">{isToday ? 'Market day is today' : 'Next market day'}</p>
      <p className="f-date">
        {WEEKDAYS[nd.getUTCDay()]}<br />
        {nd.getUTCDate()} {MONTHS[nd.getUTCMonth()]} {nd.getUTCFullYear()}
      </p>
      <p className="f-sub">Opens 8:00 AM.</p>

      <div className="f-cols">
        <div>
          <h4>Visit</h4>
          <a href="#visit">How the rotation works</a>
          <a href="#calendar">Calendar</a>
          <span>Sundays skipped</span>
        </div>
        <div>
          <h4>Categories</h4>
          <a href="#categories">Fresh produce</a>
          <a href="#categories">Cooked food</a>
          <a href="#categories">Crafts and household</a>
          <a href="#categories">Services</a>
        </div>
        <div>
          <h4>Follow</h4>
          <a href="#notified"><RiNotification3Line className="ri" size="1.1em" aria-hidden />Get notified</a>
          <a href="https://itammarket.vercel.app" target="_blank" rel="noopener">Current Itam Market site</a>
          <a href="#next">Back to top<RiArrowUpLine className="ri" size="1.1em" aria-hidden /></a>
        </div>
      </div>

      <div className="f-bottom">
        <span>Itam Market preview. Dates calculated from the eight-day cycle, Sundays skipped.</span>
        <a href="#next">Back to top<RiArrowUpLine className="ri" size="1.1em" aria-hidden /></a>
      </div>
    </footer>
  );
}
