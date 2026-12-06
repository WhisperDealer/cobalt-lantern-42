import { useEffect, useRef, useState } from 'react';
import { MEDIA } from '../data/org.js';

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// A muted looping clip (public/media/<name>.webm|mp4|webp). Plays only while `active` and on screen.
export function LoopVideo({ name, active = true, className }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    if (!active) {
      el.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? el.play().catch(() => {}) : el.pause()),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [active]);
  return (
    <video ref={ref} className={className} muted loop playsInline preload="none" poster={`${MEDIA}${name}.webp`}>
      <source src={`${MEDIA}${name}.webm`} type="video/webm" />
      <source src={`${MEDIA}${name}.mp4`} type="video/mp4" />
    </video>
  );
}

const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

// One Book of Blood entry's player. Nothing loads from YouTube until the visitor presses play.
export function EncounterPlayer({ entry }) {
  const [playing, setPlaying] = useState(false);
  useEffect(() => setPlaying(false), [entry.id]);

  if (entry.video) {
    return (
      <video key={entry.id} className="player__media" controls playsInline preload="none" poster={`${MEDIA}${entry.poster}`}>
        <source src={`${MEDIA}${entry.video}`} type="video/mp4" />
      </video>
    );
  }
  if (playing) {
    return (
      <iframe
        className="player__media"
        src={`https://www.youtube-nocookie.com/embed/${entry.youtube}?start=${entry.start || 0}&autoplay=1&rel=0`}
        title={entry.title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }
  return (
    <button type="button" className="player__poster" onClick={() => setPlaying(true)}>
      <img src={`${MEDIA}${entry.poster}`} alt="" loading="lazy" />
      <span className="player__play" aria-hidden="true" />
      <span className="player__hint">
        Play{entry.start ? ` from ${clock(entry.start)}` : ''}
        <small>Loads the YouTube player</small>
      </span>
    </button>
  );
}

// Adds `is-in` the first time the element scrolls into view (see .reveal in base.css).
// Kept in state, not set with classList, so a re-render with a changed className doesn't drop it.
export function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal${shown ? ' is-in' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
