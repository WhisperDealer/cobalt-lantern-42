import { Link } from 'react-router';
import { Panel } from '../components/mobiglas/Panel.jsx';
import { Icon } from '../components/mobiglas/icons.jsx';
import { COPY, MEDIA, ORG, PATH, PILLARS, SCHEDULE } from '../data/org.js';

const ext = { target: '_blank', rel: 'noopener noreferrer' };
const fact = (label) => ORG.facts.find((f) => f.label === label);
const PILLAR_ICONS = ['target', 'trend', 'users', 'mask'];

// The sigil as a hologram turning on a projection ring, like an item in the game's mobiGlas. It is the
// flat mark stacked a few times along its depth: the two outer copies are the lit faces and the ones
// between them make the edge. Keep the count small; each copy is its own layer.
const SLICES = 9;

function Sigil() {
  return (
    <div className="holo viewer__sigil" aria-hidden="true">
      <div className="holo__spin">
        {Array.from({ length: SLICES }, (_, i) => (
          <img
            key={i}
            src={`${MEDIA}mark.webp`}
            alt=""
            className={i === 0 || i === SLICES - 1 ? 'is-face' : undefined}
            style={{ '--z': i / (SLICES - 1) - 0.5 }}
          />
        ))}
      </div>
      <span className="holo__ring" />
    </div>
  );
}

// The dashboard, laid out like the game's Home app: three columns of summary panels, each with an
// arrow that opens the app it summarises. The outer columns lean in toward the viewer.
export default function Home() {
  return (
    <div className="home">
      <div className="home__col home__col--l">
        <Panel icon="signal" title="Recruitment" to="/joining" goLabel="Open Joining" className="grow" i={0}>
          <div className="tile tile--center recruit grow">
            <strong>
              <i className="beacon" aria-hidden="true" />
              Recruiting
            </strong>
            <p>{COPY.enlist}</p>
            <div className="actions">
              <a href={ORG.discord} {...ext} className="btn btn--primary btn--sm">
                Join the Discord
              </a>
              <a href={ORG.rsi} {...ext} className="btn btn--ghost btn--sm">
                RSI ↗
              </a>
            </div>
          </div>
        </Panel>

        <Panel icon="clock" title="When we play" to="/operations" goLabel="Open Ops" i={1}>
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

        <Panel icon="org" title="Org" href={ORG.rsi} goLabel="Open the RSI org page" i={2}>
          <div className="pair">
            {['Archetype', 'Focus'].map((label) => (
              <div key={label} className="tile tile--center readout">
                <b>{fact(label).value}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="home__col home__col--c">
        <Panel icon="doctrine" title={`${ORG.name} [${ORG.sid}]`} to="/doctrine" goLabel="Open Doctrine" className="grow" bodyClass="org" i={1}>
          <div className="org__stats">
            {['Roster', 'Spectrum ID'].map((label) => (
              <div key={label} className="tile tile--center readout">
                <span>{label}</span>
                <b>{fact(label).value}</b>
              </div>
            ))}
          </div>
          <div className="tile viewer">
            <Sigil />
            <div className="viewer__text">
              <h1>
                <span className="sr-only">{ORG.name}: </span>
                {ORG.motto[0]} <em>{ORG.motto[1]}</em>
              </h1>
              <p>{ORG.lead}</p>
            </div>
          </div>
        </Panel>

        <Panel icon="list" title="Doctrine" to="/doctrine" goLabel="Open Doctrine" i={2}>
          <ul className="pillar-tiles">
            {PILLARS.map((p, i) => (
              <li key={p.title}>
                <Link to="/doctrine" state={{ i }} className="tile tile--center tile--link">
                  <Icon name={PILLAR_ICONS[i]} />
                  <span>{p.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="home__col home__col--r">
        <Panel icon="path" title="The path" to="/path" goLabel="Open Path" className="grow" i={2}>
          <ol className="tile ladder">
            {PATH.map((s, i) => (
              <li key={s.title}>
                <Link to="/path" state={{ i }} className={`rung rung--${s.side}`}>
                  <span className="rung__rank">{s.rank}</span>
                  <i aria-hidden="true" />
                  <span className="rung__title">{s.title}</span>
                </Link>
              </li>
            ))}
          </ol>
        </Panel>
      </div>
    </div>
  );
}
