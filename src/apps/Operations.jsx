import { useState } from 'react';
import { ListReader, Panel } from '../components/mobiglas/Panel.jsx';
import { COPY, EVENT_TYPES, SCHEDULE, app } from '../data/org.js';

const APP = app('operations');

export default function Operations() {
  const [active, setActive] = useState(0);
  const e = EVENT_TYPES[active];
  return (
    <>
      <h1 className="sr-only">{APP.title}</h1>
      <ListReader
        icon="operations"
        listTitle={APP.title}
        readerIcon="list"
        readerTitle="Event type"
        items={EVENT_TYPES.map((x, i) => ({ key: x.name, n: String(i + 1).padStart(2, '0'), title: x.name }))}
        active={active}
        onSelect={setActive}
        note={APP.lead}
        after={
          <div className="pair pair--panels">
            <Panel icon="clock" title="When we play" i={2}>
              <ul className="rows">
                {SCHEDULE.map((s) => (
                  <li key={s.day}>
                    <span>{s.day}</span>
                    <b>{s.time}</b>
                  </li>
                ))}
              </ul>
              <p className="panel__note">{COPY.schedule}</p>
            </Panel>
            <Panel icon="coin" title="The split" i={3}>
              <div className="tile tile--center readout readout--big">
                <b>0</b>
                <span>shares taken by the org</span>
              </div>
              <p className="panel__note">{COPY.split}</p>
            </Panel>
          </div>
        }
      >
        <div className="read">
          <h3>{e.name}</h3>
          <p className="lead">{e.text}</p>
        </div>
      </ListReader>
    </>
  );
}
