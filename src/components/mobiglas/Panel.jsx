import { useRef } from 'react';
import { Link } from 'react-router';
import { Icon } from './icons.jsx';

// One holographic panel: a header strip (icon, title, a round button that opens the full app) over a
// glass body with a glowing lip along the bottom. `i` staggers its flicker-in. Without a title it is
// just the body and frame.
export function Panel({ icon, title, to, state, href, goLabel, className = '', bodyClass = '', i = 0, children }) {
  return (
    <section className={`panel ${className}`} style={{ '--i': i }}>
      {title && (
        <header className="panel__head">
          {icon && <Icon name={icon} />}
          <h2 className="panel__title">{title}</h2>
          <span className="panel__dots" aria-hidden="true" />
          {to && (
            <Link className="panel__go" to={to} state={state} aria-label={goLabel}>
              <Icon name="arrow" />
            </Link>
          )}
          {href && (
            <a className="panel__go" href={href} target="_blank" rel="noopener noreferrer" aria-label={goLabel}>
              <Icon name="arrow" />
            </a>
          )}
        </header>
      )}
      <div className={`panel__body ${bodyClass}`}>{children}</div>
      {/* The scanlines over the panel. */}
      <span className="panel__fx" aria-hidden="true" />
    </section>
  );
}

// The layout most apps use, after the game's Journal and Contracts apps: a list on the left and the
// selected entry in a reader on the right. `items` are { key, n, title, sub, side }. `note` goes under
// the list, `after` under the reader, and `pending` is a greyed last row.
export function ListReader({ icon, listTitle, readerIcon, readerTitle, items, active, onSelect, note, pending, after, children }) {
  const reader = useRef(null);
  const select = (i) => {
    onSelect(i);
    // When the two stack on a narrow screen, bring the reader into view.
    if (matchMedia('(max-width: 900px)').matches) {
      reader.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
  };
  return (
    <div className="lr">
      <Panel icon={icon} title={listTitle} className="lr__list" bodyClass="scroll">
        <ol className="entries">
          {items.map((it, i) => (
            <li key={it.key}>
              <button
                type="button"
                className={`entry${it.side ? ` entry--${it.side}` : ''}${active === i ? ' is-active' : ''}`}
                aria-pressed={active === i}
                onClick={() => select(i)}
              >
                {it.n && <span className="entry__n">{it.n}</span>}
                <span className="entry__body">
                  <strong>{it.title}</strong>
                  {it.sub && <span>{it.sub}</span>}
                </span>
              </button>
            </li>
          ))}
          {pending && (
            <li className="entry entry--pending">
              <span className="entry__n">···</span>
              <span className="entry__body">
                <strong>{pending[0]}</strong>
                <span>{pending[1]}</span>
              </span>
            </li>
          )}
        </ol>
        {note && <p className="panel__note">{note}</p>}
      </Panel>
      <div className="lr__main" ref={reader}>
        <Panel icon={readerIcon} title={readerTitle} className="lr__reader" bodyClass="scroll" i={1}>
          {children}
        </Panel>
        {after}
      </div>
    </div>
  );
}
