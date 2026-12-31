import { MONTHS, WEEKDAYS } from '../lib/marketDays';
import type { MarketDay } from '../lib/marketDays';
import { RiArrowUpLine, RiNotification3Line } from '@remixicon/react';
import { Link } from 'react-router-dom';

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
          <Link to="/how-it-works">How the rotation works</Link>
          <Link to="/dates">Calendar</Link>
          <span>Sundays skipped</span>
        </div>
        <div>
          <h4>Categories</h4>
          <Link to="/categories">Fresh produce</Link>
          <Link to="/categories">Cooked food</Link>
          <Link to="/categories">Crafts and household</Link>
          <Link to="/categories">Services</Link>
        </div>
        <div>
          <h4>Follow</h4>
          <Link to="/visit"><RiNotification3Line className="ri" size="1.1em" aria-hidden />Get notified</Link>
          <a href="https://itammarket.vercel.app" target="_blank" rel="noopener">Current Itam Market site</a>
          <button type="button" className="to-top" onClick={() => window.scrollTo({top:0,behavior:'smooth'})}>Back to top<RiArrowUpLine className="ri" size="1.1em" aria-hidden /></button>
        </div>
      </div>

      <div className="f-bottom">
        <span>Itam Market preview. Dates calculated from the eight-day cycle, Sundays skipped.</span>
        <button type="button" className="to-top" onClick={() => window.scrollTo({top:0,behavior:'smooth'})}>Back to top<RiArrowUpLine className="ri" size="1.1em" aria-hidden /></button>
      </div>
    </footer>
  );
}
