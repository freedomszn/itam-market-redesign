/*
 * BlurText — adapted from React Bits (reactbits.dev), copy-in component.
 * Word-by-word blur reveal driven by GSAP ScrollTrigger. Text is rendered
 * visible by default; GSAP only sets the "from" state when it runs, so the
 * heading never depends on animation to be readable.
 */
import { useEffect, useRef } from 'react';
import type { ElementType } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface BlurTextProps {
  text: string;
  as?: ElementType;
  className?: string;
}

export function BlurText({ text, as: Tag = 'h2', className }: BlurTextProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const words = el.querySelectorAll('.blur-word');
    const tween = gsap.fromTo(
      words,
      { opacity: 0, filter: 'blur(10px)', y: 14 },
      {
        opacity: 1,
        filter: 'blur(0px)',
        y: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.06,
        scrollTrigger: { trigger: el, start: 'top 86%', once: true },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [text]);

  const lines = text.split('\n');
  return (
    <Tag ref={ref} className={className} aria-label={text.replace('\n', ' ')}>
      {lines.map((line, li) => (
        <span key={li} aria-hidden="true">
          {line.split(' ').map((word, wi) => (
            <span key={wi}>
              <span className="blur-word">{word}</span>
              {wi < line.split(' ').length - 1 ? ' ' : ''}
            </span>
          ))}
          {li < lines.length - 1 && <br />}
        </span>
      ))}
    </Tag>
  );
}
