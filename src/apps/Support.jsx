import { Panel } from '../components/mobiglas/Panel.jsx';
import { Icon } from '../components/mobiglas/icons.jsx';
import { ORG, app } from '../data/org.js';

const APP = app('support');
const ext = { target: '_blank', rel: 'noopener noreferrer' };

// Modelled on the game's Wallet app: one centred card.
export default function Support() {
  return (
    <div className="solo">
      <Panel icon="support" title="Support the org" bodyClass="solo__body">
        <Icon name="coin" className="solo__icon" />
        <h1>{APP.title}</h1>
        <p>{APP.lead}</p>
        <div className="actions">
          <a href={ORG.kofi} {...ext} className="btn btn--primary">
            Ko-fi ↗
          </a>
          <a href={ORG.patreon} {...ext} className="btn btn--ghost">
            Patreon ↗
          </a>
        </div>
      </Panel>
    </div>
  );
}
