// Accessible tabs for the `.w-tabs` markup (menu of `.w-tab-link`s + `.w-tab-pane`s,
// matched by order). Panes cross-fade like the original: 100ms out, 300ms in.
import { gsap } from 'gsap';

export function initTabs(root, { onChange } = {}) {
  const links = [...root.querySelectorAll(':scope > .w-tab-menu > .w-tab-link')];
  const panes = [...root.querySelectorAll(':scope > .w-tab-content > .w-tab-pane')];
  const uid = Math.random().toString(36).slice(2, 8);
  let current = Math.max(0, links.findIndex((l) => l.classList.contains('w--current')));

  root.querySelector(':scope > .w-tab-menu').setAttribute('role', 'tablist');
  links.forEach((link, i) => {
    link.setAttribute('role', 'tab');
    link.id = `tab-${uid}-${i}`;
    link.setAttribute('aria-selected', String(i === current));
    link.setAttribute('tabindex', i === current ? '0' : '-1');
    if (panes[i]) {
      panes[i].id = `pane-${uid}-${i}`;
      panes[i].setAttribute('role', 'tabpanel');
      panes[i].setAttribute('aria-labelledby', link.id);
      link.setAttribute('aria-controls', panes[i].id);
    }
    link.addEventListener('click', (e) => {
      e.preventDefault();
      select(i);
    });
    link.addEventListener('keydown', (e) => {
      const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      if (e.key in keys) {
        e.preventDefault();
        const next = (i + keys[e.key] + links.length) % links.length;
        select(next);
        links[next].focus();
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        select(i);
      }
    });
  });

  function select(i) {
    if (i === current) return;
    const prev = current;
    current = i;
    links.forEach((link, j) => {
      link.classList.toggle('w--current', j === i);
      link.setAttribute('aria-selected', String(j === i));
      link.setAttribute('tabindex', j === i ? '0' : '-1');
    });
    const from = panes[prev];
    const to = panes[i];
    if (from && to) {
      gsap.to(from, {
        opacity: 0,
        duration: 0.1,
        onComplete: () => {
          from.classList.remove('w--tab-active');
          to.classList.add('w--tab-active');
          gsap.fromTo(to, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power1.out' });
        },
      });
    }
    onChange?.(i, prev, links);
  }

  onChange?.(current, -1, links);
}
