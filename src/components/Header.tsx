import { useEffect, useRef, useState } from 'react';
import { lagosNow, pad } from '../lib/marketDays';
import { Hamburger } from './reactbits/Hamburger';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { scrollToHowItWorks } from '../lib/navigation';

export function Header({ nowMs }: { nowMs: number }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const { pathname } = useLocation();

  const ln = lagosNow(nowMs);
  const clock = `${pad(ln.getUTCHours())}:${pad(ln.getUTCMinutes())}:${pad(ln.getUTCSeconds())} WAT`;

  function closeMenu() {
    setOpen(false);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMounted(false), 470);
  }

  function toggleMenu() {
    if (open) {
      closeMenu();
      return;
    }
    window.clearTimeout(timer.current);
    setMounted(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)));
  }

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') closeMenu();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header>
      <div className="bar">
        <Link className="wordmark" to="/" aria-label="Itam Market home">
          <img src="/logo-green.png" alt="" />
        </Link>
        <button
          id="menuBtn"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="menu"
          onClick={toggleMenu}
        >
          <Hamburger open={open} />
        </button>
      </div>
      <div className={open ? 'menu open' : 'menu'} id="menu" hidden={!mounted}>
        <div className="menu-inner">
          <div className="menu-body">
            <nav aria-label="Page">
              <NavLink to="/" end onClick={closeMenu} className={({isActive}) => isActive ? 'active' : undefined}>Home</NavLink>
              <NavLink to="/dates" onClick={closeMenu} className={({isActive}) => isActive ? 'active' : undefined}>Dates</NavLink>
              <NavLink to="/categories" onClick={closeMenu} className={({isActive}) => isActive ? 'active' : undefined}>Categories</NavLink>
              <Link to="/#how-it-works" onClick={() => { closeMenu(); if (pathname === '/') scrollToHowItWorks(); }}>How it works</Link>
              <NavLink to="/visit" onClick={closeMenu} className={({isActive}) => isActive ? 'active' : undefined}>Get notified</NavLink>
            </nav>
            <div className="menu-meta">
              <div>Uyo, Akwa Ibom</div>
              <div className="big">{clock}</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
