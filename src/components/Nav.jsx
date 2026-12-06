import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { MEDIA, ORG } from '../data/org.js';

const LINKS = [
  ['#about', 'About'],
  ['#recruit', 'Joining'],
  ['#path', 'The path'],
  ['#operations', 'Operations'],
  ['#book-of-blood', 'Book of Blood'],
  ['#faq', 'FAQ'],
];

export function LockIcon() {
  return (
    <svg className="lock" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x="3" y="7" width="10" height="7" rx="1" fill="currentColor" />
    </svg>
  );
}

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav${solid || open ? ' is-solid' : ''}`}>
      <div className="nav__inner">
        <a href="#top" className="nav__brand" onClick={() => setOpen(false)}>
          <img src={`${MEDIA}mark.webp`} alt="" width="600" height="858" />
          <span>{ORG.name}</span>
        </a>
        <nav id="site-menu" className={`nav__links${open ? ' is-open' : ''}`} aria-label="Sections">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <Link to="/members" className="btn btn--ghost btn--sm nav__members">
          <LockIcon />
          Members area
        </Link>
        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
