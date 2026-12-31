/*
 * Magnet — adapted from React Bits (reactbits.dev), copy-in component.
 * The wrapped element leans gently toward the cursor and springs back on
 * leave. Pointer-fine devices only; no effect on touch or reduced motion.
 */
import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import gsap from 'gsap';

interface MagnetProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export function Magnet({ children, strength = 0.35, className }: MagnetProps) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    function onMove(event: MouseEvent) {
      const rect = el!.getBoundingClientRect();
      const x = event.clientX - (rect.left + rect.width / 2);
      const y = event.clientY - (rect.top + rect.height / 2);
      gsap.to(el, { x: x * strength, y: y * strength, duration: 0.4, ease: 'power3.out' });
    }
    function onLeave() {
      gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
    }
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      gsap.killTweensOf(el);
    };
  }, [strength]);

  return (
    <span ref={ref} className={className ? `magnet ${className}` : 'magnet'}>
      {children}
    </span>
  );
}
