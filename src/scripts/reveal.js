// Scroll-into-view reveals driven by the utility classes used throughout the markup:
//   .fade-in-{100..400}-ms, .slide-in-from-{bottom|left|right}-{100..400}-ms
// Values match the original interactions: trigger when the element is 10% into the
// viewport, 1000ms outQuart, delay taken from the class name, 100px travel for slides.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const OFFSETS = { bottom: { y: 100 }, left: { x: -100 }, right: { x: 100 } };
const PATTERN = /^(fade-in|slide-in-from-(bottom|left|right))-(\d+)-ms$/;

export function initReveals() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[class*="fade-in-"], [class*="slide-in-from-"]').forEach((el) => {
    const match = [...el.classList].map((c) => c.match(PATTERN)).find(Boolean);
    if (!match) return;
    if (reduced) {
      gsap.set(el, { opacity: 1 });
      return;
    }
    const [, , direction, delay] = match;
    gsap.fromTo(
      el,
      { opacity: 0, ...(direction ? OFFSETS[direction] : {}) },
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 1,
        delay: Number(delay) / 1000,
        ease: 'power4.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      },
    );
  });
}
