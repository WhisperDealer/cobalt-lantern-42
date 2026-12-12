import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router';
import { APPS, COPY, MEDIA, ORG } from '../../data/org.js';
import { Icon } from './icons.jsx';
import Rays from './Rays.jsx';
import { play, preload, setSound, soundOn } from './sound.js';
import '../../styles/mobiglas.css';
import '../../styles/apps.css';

const HOME_TITLE = document.title;

// How long a phase of the opening lasts before the next starts on its own. `space` waits for the visitor.
const NEXT = { arm: ['opening', 650], opening: ['open', 2000] };

// The shell every page renders in: the space background, the arm with its wrist projector, the app
// viewport and the dock. A first visit to the home page plays the opening, as in the game:
//   space    empty space, waiting for any click or key
//   arm      the left arm comes up
//   opening  the emitter fires: its light fans up, the dock rises and the panels flicker in
//   open     the resting state
// It plays on every load of the home page. Deep links and reduced motion start `open`.
export default function MobiGlas() {
  const { pathname } = useLocation();
  const [phase, setPhase] = useState(() =>
    pathname !== '/' || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'open' : 'space'
  );
  const [sound, setSoundState] = useState(soundOn);
  const dock = useRef(null);
  const firstPath = useRef(pathname);

  useEffect(() => {
    preload();
  }, []);

  useEffect(() => {
    if (phase === 'opening') play('open');
    if (!NEXT[phase]) return;
    const [next, delay] = NEXT[phase];
    const timer = setTimeout(() => setPhase(next), delay);
    return () => clearTimeout(timer);
  }, [phase]);

  // In empty space, any click or key press raises the arm.
  const waiting = phase === 'space' || phase === 'arm';
  useEffect(() => {
    if (phase !== 'space') return;
    const fire = (e) => {
      if (e.type === 'keydown' && !['Enter', ' ', 'F1'].includes(e.key)) return;
      e.preventDefault();
      setPhase('arm');
    };
    addEventListener('pointerdown', fire);
    addEventListener('keydown', fire);
    return () => {
      removeEventListener('pointerdown', fire);
      removeEventListener('keydown', fire);
    };
  }, [phase]);

  // The background shifts a little against the pointer, the clouds more than the stars behind them.
  const space = useRef(null);
  const frame = useRef(0);
  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse' || frame.current) return;
    const x = (e.clientX / innerWidth) * 2 - 1;
    const y = (e.clientY / innerHeight) * 2 - 1;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      space.current?.style.setProperty('--px', x.toFixed(3));
      space.current?.style.setProperty('--py', y.toFixed(3));
    });
  };

  const current = APPS.find((a) => a.path === pathname) || APPS[0];

  useEffect(() => {
    document.title = current.id === 'home' ? HOME_TITLE : `${current.title} · ${ORG.name} [${ORG.sid}]`;
    // On a narrow screen the dock scrolls sideways: keep the open app's button in it. (Not scrollIntoView,
    // which would also scroll the shell itself while the dock is still off screen.)
    const btn = dock.current?.querySelector('.active');
    if (btn) dock.current.scrollLeft = btn.offsetLeft - (dock.current.clientWidth - btn.offsetWidth) / 2;
  }, [current]);

  // Opening an app has its own sound; the path it loaded on is not an app being opened.
  useEffect(() => {
    if (firstPath.current === pathname) {
      firstPath.current = null;
      return;
    }
    firstPath.current = null;
    play('select');
  }, [pathname]);

  // Interface sounds for every control in the shell, by delegation.
  const hovered = useRef(null);
  const onPointerOver = (e) => {
    const el = e.target.closest('a, button:not([disabled])');
    if (el === hovered.current) return;
    hovered.current = el;
    if (el && e.pointerType === 'mouse') play('hover');
  };
  const onClick = (e) => {
    const el = e.target.closest('a, button:not([disabled])');
    // In-site links open an app, which plays `select`.
    if (el && !el.matches('a:not([target])')) play('click');
  };

  const toggleSound = () => {
    setSound(!sound);
    setSoundState(!sound);
  };

  return (
    <div className={`mg mg--${phase}`} onPointerOver={onPointerOver} onPointerMove={onPointerMove} onClick={onClick}>
      <div className="mg__space" ref={space} aria-hidden="true">
        <img
          src={`${MEDIA}space.webp`}
          srcSet={`${MEDIA}space-1280.webp 1280w, ${MEDIA}space.webp 1920w`}
          sizes="100vw"
          alt=""
        />
        <div className="mg__clouds" style={{ backgroundImage: `url(${MEDIA}space-clouds.webp)` }} />
      </div>
      <div className="mg__cone" aria-hidden="true" />
      <div className="mg__arm" aria-hidden="true">
        <img src={`${MEDIA}arm.webp`} alt="" width="1920" height="520" />
        <i />
        <i />
        <i />
      </div>

      {/* Keyed by path so each app flickers in when it opens. */}
      <main className="mg__app" key={pathname}>
        {!waiting && <Outlet />}
        <p className="mg__legal mg__legal--inline">{COPY.legal}</p>
      </main>

      <Rays show={!waiting} watch={pathname + phase} />

      {phase === 'space' && (
        <button type="button" className="mg__hint">
          Click to open mobiGlas
        </button>
      )}

      <nav className="dock" aria-label="Apps" inert={waiting}>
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
        <button
          type="button"
          className="dock__sound"
          aria-pressed={sound}
          aria-label="Interface sounds"
          title={sound ? 'Sounds on' : 'Sounds off'}
          onClick={toggleSound}
        >
          <Icon name={sound ? 'sound' : 'mute'} />
        </button>
      </nav>
      <p className="mg__legal mg__legal--bar">{COPY.legal}</p>
    </div>
  );
}
