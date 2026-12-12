import { useState } from 'react';
import { useLocation } from 'react-router';
import { ListReader } from '../components/mobiglas/Panel.jsx';
import { LoopVideo } from '../components/media.jsx';
import { PILLARS, app } from '../data/org.js';

const APP = app('doctrine');

export default function Doctrine() {
  const { state } = useLocation();
  const [active, setActive] = useState(state?.i ?? 0);
  const p = PILLARS[active];
  return (
    <>
      <h1 className="sr-only">{APP.title}</h1>
      <ListReader
        icon="doctrine"
        listTitle={APP.title}
        readerIcon="film"
        readerTitle={p.caption}
        items={PILLARS.map((x, i) => ({ key: x.title, n: `0${i + 1}`, title: x.title }))}
        active={active}
        onSelect={setActive}
        note={APP.lead}
      >
        <div className="screen frame">
          <LoopVideo key={p.clip} name={p.clip} />
          <span className="screen__tint" aria-hidden="true" />
        </div>
        <div className="read">
          <h3>{p.title}</h3>
          <p>{p.text}</p>
        </div>
      </ListReader>
    </>
  );
}
