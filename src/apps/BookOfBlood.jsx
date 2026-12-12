import { useState } from 'react';
import { ListReader } from '../components/mobiglas/Panel.jsx';
import { EncounterPlayer } from '../components/media.jsx';
import { COPY, ENCOUNTERS, app } from '../data/org.js';

const APP = app('blood');

export default function BookOfBlood() {
  const [active, setActive] = useState(0);
  const entry = ENCOUNTERS[active];
  return (
    <>
      <h1 className="sr-only">{APP.title}</h1>
      <ListReader
        icon="blood"
        listTitle={APP.title}
        readerIcon="film"
        readerTitle={entry.kind}
        items={ENCOUNTERS.map((e, i) => ({
          key: e.id,
          n: String(i + 1).padStart(3, '0'),
          title: e.title,
          sub: `${e.kind} · ${e.versus}`,
        }))}
        active={active}
        onSelect={setActive}
        note={APP.lead}
        pending={COPY.pending}
      >
        <div className="screen frame player">
          <EncounterPlayer entry={entry} />
        </div>
        <div className="read">
          <h3>{entry.title}</h3>
          <p>{entry.text}</p>
          {entry.credit && <p className="fine">{entry.credit}</p>}
        </div>
      </ListReader>
    </>
  );
}
