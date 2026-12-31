import { useEffect, useRef, useState } from 'react';
import { lagosNow, pad } from '../lib/marketDays';
import { Hamburger } from './reactbits/Hamburger';

export function Header({ nowMs }: { nowMs: number }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const timer = useRef<number | undefined>(undefined);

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
        <a className="wordmark" href="#next" aria-label="Itam Market">
          <img src="/logo-green.png" alt="" />
        </a>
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
              <a href="#next" onClick={closeMenu}>Next market</a>
              <a href="#dates" onClick={closeMenu}>Dates</a>
              <a href="#categories" onClick={closeMenu}>Categories</a>
              <a href="#visit" onClick={closeMenu}>Visit</a>
              <a href="#notified" onClick={closeMenu}>Get notified</a>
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
