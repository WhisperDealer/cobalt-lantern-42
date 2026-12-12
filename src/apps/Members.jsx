import { Panel } from '../components/mobiglas/Panel.jsx';
import { Icon } from '../components/mobiglas/icons.jsx';
import { ORG } from '../data/org.js';

// The members area is a shell until the API and logins exist. Each module below names what it
// will show; none of them invent data. Replace `MODULES` tiles with live components as they land.
const MODULES = [
  {
    id: 'event',
    wide: true,
    title: 'Highlighted event',
    text: 'The next operation that matters: what it is, who is leading it, and where to sign up.',
  },
  {
    id: 'priorities',
    title: 'Org priorities and goals',
    text: 'What BlightVeil is working towards right now, set by the High Council.',
  },
  {
    id: 'loadouts',
    title: 'BlightVeil meta loadouts',
    text: 'The org’s recommended ship fits and infantry kits, updated when a patch moves the meta.',
  },
  {
    id: 'quartermaster',
    title: 'Quartermaster',
    text: 'Request gear and ships, and see your balance once the member bank is connected.',
  },
  {
    id: 'calendar',
    wide: true,
    title: 'Event calendar',
    text: 'Every training, practice and operation, marked blue or red, in your own time zone.',
  },
];

export default function Members() {
  return (
    <div className="members">
      <Panel bodyClass="scroll members__body">
        <div className="page-header">
          <div>
            <h1>Members area</h1>
            <p>For BlightVeil Legion and Knights</p>
          </div>
        </div>

        <section className="tile gate">
          <Icon name="members" />
          <div>
            <h2>Sign-in is not open yet</h2>
            <p>
              Member logins arrive with the BlightVeil API. Until then, everything here still lives in the{' '}
              <a href={ORG.discord} target="_blank" rel="noopener noreferrer">
                Discord
              </a>
              .
            </p>
          </div>
          <button type="button" className="btn btn--primary" disabled>
            Sign in
          </button>
        </section>

        <ul className="modules">
          {MODULES.map((m) => (
            <li key={m.id} className={`tile module${m.wide ? ' module--wide' : ''}`}>
              <span className="tag tag--muted">Not connected</span>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
