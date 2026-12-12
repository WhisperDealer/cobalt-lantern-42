import { useState } from 'react';
import { useLocation } from 'react-router';
import { ListReader, Panel } from '../components/mobiglas/Panel.jsx';
import { COPY, DISCIPLINES, PATH, app } from '../data/org.js';

const APP = app('path');

// Modelled on the game's Reputation app: the ranks down the left, the selected rank's requirements in
// the reader, and the four disciplines as tiles underneath.
export default function Path() {
  const { state } = useLocation();
  const [open, setOpen] = useState(state?.i ?? 0);
  const step = PATH[open];
  return (
    <>
      <h1 className="sr-only">{APP.title}</h1>
      <ListReader
        icon="path"
        listTitle={APP.title}
        readerIcon="list"
        readerTitle={`${step.rank} · ${step.title}`}
        items={PATH.map((s) => ({ key: s.title, n: s.rank, title: s.title, side: s.side }))}
        active={open}
        onSelect={setOpen}
        note={APP.lead}
        after={
          <Panel icon="users" title="Four disciplines" bodyClass="scroll" className="disciplines" i={2}>
            <ul className="tiles-4">
              {DISCIPLINES.map((d) => (
                <li key={d.name} className="tile">
                  <span className="tag tag--muted">{d.kind}</span>
                  <h3>{d.name}</h3>
                  <p>{d.text}</p>
                  {d.specs.length > 0 && (
                    <span className="specs">
                      {d.specs.map((s) => (
                        <span key={s} className="tag">
                          {s}
                        </span>
                      ))}
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <p className="muted">{COPY.disciplines[0]}</p>
            <p className="note">{COPY.disciplines[1]}</p>
          </Panel>
        }
      >
        <div className={`read read--${step.side}`}>
          <span className={`tag tag--${step.side}`}>{step.side === 'legion' ? 'Legion' : 'Knights'}</span>
          <h3>{step.title}</h3>
          <p className="lead">{step.text}</p>
          <ul className="checks">
            {step.detail.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          {step.stop && <p className="note">{step.stop}</p>}
        </div>
      </ListReader>
    </>
  );
}
