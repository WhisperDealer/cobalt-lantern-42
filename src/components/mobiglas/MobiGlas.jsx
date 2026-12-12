import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router';
import { APPS, COPY, MEDIA, ORG } from '../../data/org.js';
import { Icon } from './icons.jsx';
import '../../styles/mobiglas.css';
import '../../styles/apps.css';

const SEEN = 'bvl-mobiglas-open';
const HOME_TITLE = document.title;

function seen() {
  try {
    return sessionStorage.getItem(SEEN) === '1';
  } catch {
    return false;
  }
}

// The shell every page renders in: the space background, the app viewport and the dock.
// A first visit to the home page starts on empty space (`space`), then the mobiGlas opens over it
// (`opening`: the emitter lights, the dock rises, the panels flicker in) and stays `open`. Deep links,
// later visits in the same session and reduced motion start `open`.
export default function MobiGlas() {
  const { pathname } = useLocation();
  const [phase, setPhase] = useState(() =>
    pathname !== '/' || matchMedia('(prefers-reduced-motion: reduce)').matches || seen() ? 'open' : 'space'
  );

  useEffect(() => {
    if (phase === 'open') return;
    const timer = setTimeout(
      () => {
        if (phase === 'space') return setPhase('opening');
        setPhase('open');
        try {
          sessionStorage.setItem(SEEN, '1');
        } catch {
          // Private mode: the opening just plays again next time.
        }
      },
      phase === 'space' ? 1000 : 2000
    );
    return () => clearTimeout(timer);
  }, [phase]);

  const dock = useRef(null);
  const current = APPS.find((a) => a.path === pathname) || APPS[0];

  useEffect(() => {
    document.title = current.id === 'home' ? HOME_TITLE : `${current.title} · ${ORG.name} [${ORG.sid}]`;
    // On a narrow screen the dock scrolls sideways: keep the open app's button in it. (Not scrollIntoView,
    // which would also scroll the shell itself while the dock is still off screen.)
    const btn = dock.current?.querySelector('.active');
    if (btn) dock.current.scrollLeft = btn.offsetLeft - (dock.current.clientWidth - btn.offsetWidth) / 2;
  }, [current]);

  const closed = phase === 'space';

  return (
    <div className={`mg mg--${phase}`}>
      <div className="mg__space" aria-hidden="true">
        <img
          src={`${MEDIA}space.webp`}
          srcSet={`${MEDIA}space-1280.webp 1280w, ${MEDIA}space.webp 1920w`}
          sizes="100vw"
          alt=""
        />
      </div>
      <div className="mg__cone" aria-hidden="true" />

      {/* Keyed by path so each app flickers in when it opens. */}
      <main className="mg__app" key={pathname}>
        {!closed && <Outlet />}
        <p className="mg__legal mg__legal--inline">{COPY.legal}</p>
      </main>

      <div className="mg__emitter" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>

      <nav className="dock" aria-label="Apps" inert={closed}>
        <div className="dock__id">
          <img src={`${MEDIA}mark.webp`} alt="" width="600" height="858" />
          <span>
            <strong>{ORG.name}</strong>
            <small>[{ORG.sid}] · Recruiting</small>
          </span>
        </div>
        <ul className="dock__apps" ref={dock}>
          {APPS.map((a) => (
            <li key={a.id}>
              <NavLink to={a.path} end className="dock__app">
                <Icon name={a.id} />
                <span>{a.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <p className="mg__legal mg__legal--bar">{COPY.legal}</p>
    </div>
  );
}
