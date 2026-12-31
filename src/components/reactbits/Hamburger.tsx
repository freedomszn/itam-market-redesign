/*
 * Hamburger — in the spirit of React Bits (reactbits.dev) navigation
 * components. React Bits ships full menu systems (Bubble Menu, Staggered
 * Menu) rather than a plain hamburger toggle, so this borrows the
 * Staggered Menu toggle language: offset line widths, staggered timing,
 * and an elastic morph into an X. Icon only, no label — the button that
 * wraps it carries the accessible name.
 */

interface HamburgerProps {
  open: boolean;
}

export function Hamburger({ open }: HamburgerProps) {
  return (
    <span className={open ? 'hamburger open' : 'hamburger'} aria-hidden="true">
      <span className="hb-line hb-top" />
      <span className="hb-line hb-mid" />
      <span className="hb-line hb-bottom" />
    </span>
  );
}
