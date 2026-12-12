import { useEffect, useRef } from 'react';

const NS = 'http://www.w3.org/2000/svg';
const TARGETS = '.panel__head, .panel:not(:has(.panel__head))';

// The projection: a beam of light from the emitter on the wrist to the header of every panel, as in
// the game. The beams are redrawn each frame while an app is opening, so they start close together,
// pointing up at the small app in the middle of the view, and swing out to the sides as it grows.
// Once the app has settled they are left alone until the window is resized or another app opens.
// `watch` is any value that changes when an app opens.
export default function Rays({ show, watch }) {
  const ref = useRef(null);

  useEffect(() => {
    const svg = ref.current;
    const beams = svg.querySelector('g');
    const glow = svg.querySelector('radialGradient');
    if (!show) {
      beams.replaceChildren();
      return;
    }

    let frame = 0;
    let until = performance.now() + 2800;

    const draw = () => {
      frame = 0;
      const emitter = document.querySelector('.mg__arm i:last-of-type')?.getBoundingClientRect();
      const app = document.querySelector('.mg__app');
      const root = app?.querySelector(':scope > :not(.sr-only, .mg__legal)');
      // Nothing to project from (the arm is hidden on narrow screens) or onto.
      if (!emitter?.width || !root) {
        beams.replaceChildren();
        return;
      }
      const x = emitter.left + emitter.width / 2;
      const y = emitter.top + emitter.height / 2;
      glow.setAttribute('cx', x);
      glow.setAttribute('cy', y);
      glow.setAttribute('r', y);

      const targets = app.querySelectorAll(TARGETS);
      while (beams.childElementCount < targets.length * 2) {
        beams.append(document.createElementNS(NS, 'polygon'), document.createElementNS(NS, 'line'));
      }
      while (beams.childElementCount > targets.length * 2) beams.lastElementChild.remove();

      targets.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        // A header is lit across its middle; a panel with no header along its top edge.
        const ty = el.matches('.panel__head') ? r.top + r.height / 2 : r.top;
        beams.children[i * 2].setAttribute('points', `${x},${y} ${r.left},${ty} ${r.right},${ty}`);
        const line = beams.children[i * 2 + 1];
        line.setAttribute('x1', x);
        line.setAttribute('y1', y);
        line.setAttribute('x2', r.left + r.width / 2);
        line.setAttribute('y2', ty);
      });
      // The beams come on with the app they light.
      beams.style.opacity = getComputedStyle(root).opacity;

      if (performance.now() < until) frame = requestAnimationFrame(draw);
    };

    const redraw = () => {
      until = performance.now() + 400;
      if (!frame) frame = requestAnimationFrame(draw);
    };

    draw();
    addEventListener('resize', redraw);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('resize', redraw);
    };
  }, [show, watch]);

  return (
    <svg ref={ref} className="mg__rays" aria-hidden="true">
      <defs>
        <radialGradient id="mg-ray" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fb7185" stopOpacity="0.26" />
          <stop offset="0.18" stopColor="#fb7185" stopOpacity="0.09" />
          <stop offset="1" stopColor="#fb7185" stopOpacity="0.02" />
        </radialGradient>
      </defs>
      <g />
    </svg>
  );
}
