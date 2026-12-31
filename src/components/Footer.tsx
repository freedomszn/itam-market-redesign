import { MONTHS, WEEKDAYS, ordinal } from '../lib/marketDays';
import type { MarketDay } from '../lib/marketDays';
import { RiArrowUpLine } from '@remixicon/react';
import { Link, useLocation } from 'react-router-dom';
import { scrollToHowItWorks } from '../lib/navigation';

interface FooterProps {
  next: MarketDay;
  isToday: boolean;
}

export function Footer({ next, isToday }: FooterProps) {
  const nd = new Date(next.display);
  const { pathname } = useLocation();
  return (
    <footer>
      <div className="f-top">
        <Link to="/" className="f-brand" aria-label="Itam Market, home">
          <img src="/logo-cream.png" alt="" />
        </Link>
        <button
          type="button"
          className="to-top"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <RiArrowUpLine size="1.3em" aria-hidden />
        </button>
      </div>

      <p className="f-date">
        {isToday ? 'Market day is today' : 'Next market day'},{' '}
        {WEEKDAYS[nd.getUTCDay()]} {nd.getUTCDate()}<sup className="ordinal-suffix">{ordinal(nd.getUTCDate())}</sup> {MONTHS[nd.getUTCMonth()]}{' '}
        {nd.getUTCFullYear()}
      </p>

      <nav className="f-nav" aria-label="Footer">
        <Link to="/dates">Dates</Link>
        <Link to="/categories">Categories</Link>
        <Link to="/#how-it-works" onClick={() => { if (pathname === '/') scrollToHowItWorks(); }}>How it works</Link>
        <Link to="/visit">Get notified</Link>
      </nav>

      <p className="f-meta">Itam Market, Uyo</p>
    </footer>
  );
}
