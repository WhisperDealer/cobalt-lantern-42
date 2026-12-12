import { useEffect } from 'react';

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Clamp t's progress between a and b to 0..1, and smooth it.
export const ramp = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
export const ease = (x) => x * x * (3 - 2 * x);

// A pinned scroll scene: `ref` is a tall section whose first child sticks while the page scrolls
// through it. `update(t)` gets the progress through that run, 0 when the section's top reaches the
// top of the screen and 1 when its sticky child is about to scroll away. It runs at most once a
// frame, and only while the section is near the screen, so scenes off screen cost nothing.
// Pass `enabled: false` (reduced motion) to leave the scene static.
export function useScrollScene(ref, update, enabled = true) {
  useEffect(() => {
    const section = ref.current;
    if (!section || !enabled) return;
    const pin = section.firstElementChild;
    let frame = 0;
    let near = false;

    const run = () => {
      frame = 0;
      const span = section.offsetHeight - pin.offsetHeight;
      const t = span > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / span)) : 0;
      update(t);
    };
    const onScroll = () => {
      if (near && !frame) frame = requestAnimationFrame(run);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (near) onScroll();
      },
      { rootMargin: '50% 0px' }
    );

    io.observe(section);
    run();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => {
      io.disconnect();
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [ref, update, enabled]);
}
