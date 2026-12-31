import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/*
 * The images-inside-text statement from the first output, back again:
 * a large sentence with tiny market photos set inline between the words,
 * revealed word by word on scroll. Full text stays visible without GSAP
 * or with reduced motion.
 */
const PARTS: ({ text: string } | { img: string; alt: string })[] = [
  { text: 'Market day returns' },
  { img: '/images/orbit-03.jpg', alt: '' },
  { text: 'every eight days,' },
  { img: '/images/orbit-05.jpg', alt: '' },
  { text: 'and the date' },
  { img: '/images/orbit-01.jpg', alt: '' },
  { text: 'is always here before you make the trip.' },
  { img: '/images/orbit-07.jpg', alt: '' },
];

export function Statement() {
  const ref = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bits = el.querySelectorAll('.stmt-bit');
    const tween = gsap.fromTo(
      bits,
      { opacity: 0, filter: 'blur(8px)', y: 16 },
      {
        opacity: 1,
        filter: 'blur(0px)',
        y: 0,
        duration: 0.65,
        ease: 'power3.out',
        stagger: 0.045,
        scrollTrigger: { trigger: el, start: 'top 82%', once: true },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section className="statement" aria-label="Market day returns every eight days, and the date is always here before you make the trip.">
      <p ref={ref} className="stmt" aria-hidden="true">
        {PARTS.map((part, i) =>
          'img' in part ? (
            <span key={i} className="stmt-bit stmt-img-wrap">
              <img className="stmt-img" src={part.img} alt={part.alt} />
            </span>
          ) : (
            part.text.split(' ').map((word, wi) => (
              <span key={`${i}-${wi}`} className="stmt-bit stmt-word">
                {word}
                {' '}
              </span>
            ))
          ),
        )}
      </p>
    </section>
  );
}
