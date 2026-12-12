import { useState } from 'react';
import { ListReader } from '../components/mobiglas/Panel.jsx';
import { DISTINCTION, FAQ, app } from '../data/org.js';

const APP = app('faq');

export default function Faq() {
  const [active, setActive] = useState(0);
  const f = FAQ[active];
  return (
    <>
      <h1 className="sr-only">{APP.title}</h1>
      <ListReader
        icon="faq"
        listTitle={APP.title}
        readerIcon="list"
        readerTitle="Field manual"
        items={FAQ.map((x) => ({ key: x.q, title: x.q }))}
        active={active}
        onSelect={setActive}
      >
        <div className="read">
          <h3>{f.q}</h3>
          {f.a.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {f.table && (
            <div className="levels" role="table" aria-label="Nominations needed for each Distinction Level">
              {DISTINCTION.map((n, i) => (
                <div key={n} role="row" className="tile tile--center">
                  <span role="rowheader">Lv {i + 1}</span>
                  <b role="cell">{n}</b>
                </div>
              ))}
            </div>
          )}
        </div>
      </ListReader>
    </>
  );
}
