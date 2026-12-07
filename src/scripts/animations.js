// Small GSAP helpers shared by several components. Timings mirror the original
// interactions (see _starter/CONVERSION_AUDIT.md, "Animations & Interactions").
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Circular badge text: full turn every 15s, starts once scrolled into view.
export function rotateLoop(el) {
  if (reducedMotion()) return;
  gsap.to(el, {
    rotation: 360,
    duration: 15,
    ease: 'none',
    repeat: -1,
    scrollTrigger: { trigger: el, start: 'top bottom', once: true },
  });
}

// Underline under text links (.link-animation-wrapper): slides in from the left on
// hover (300ms), exits to the right on leave, then resets off-screen left.
export function initLinkUnderlines(root = document) {
  root.querySelectorAll('.link-animation-wrapper').forEach((link) => {
    const line = link.querySelector('.button-animated-line');
    if (!line || link.dataset.underline) return;
    link.dataset.underline = 'true';
    // The stylesheet parks the line at translate(-110%); hand that offset to GSAP's xPercent.
    gsap.set(line, { x: 0, xPercent: -110 });
    const enter = () => {
      gsap.killTweensOf(line);
      gsap.fromTo(line, { xPercent: -110 }, { xPercent: 0, duration: 0.3, ease: 'power1.inOut' });
    };
    const leave = () => {
      gsap.killTweensOf(line);
      gsap.to(line, { xPercent: 100, duration: 0.3, ease: 'power1.inOut', onComplete: () => gsap.set(line, { xPercent: -110 }) });
    };
    link.addEventListener('mouseenter', enter);
    link.addEventListener('mouseleave', leave);
    link.addEventListener('focus', enter);
    link.addEventListener('blur', leave);
  });
}
