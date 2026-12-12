import { Link } from 'react-router';
import { Panel } from '../components/mobiglas/Panel.jsx';
import { COPY, JOINING, LOOKING_FOR, ORG, STANDARDS, app } from '../data/org.js';

const APP = app('joining');
const ext = { target: '_blank', rel: 'noopener noreferrer' };

export default function Joining() {
  return (
    <div className="cols cols--joining">
      <Panel icon="joining" title={APP.title} bodyClass="scroll" i={0}>
        <h1 className="sr-only">{APP.title}</h1>
        <p className="lead">{APP.lead}</p>
        <ul className="checks">
          {LOOKING_FOR.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Panel>

      <Panel icon="doctrine" title="Two standards, one org" bodyClass="scroll" i={1}>
        <p className="muted">{COPY.standards[0]}</p>
        <div className="pair pair--top">
          {STANDARDS.map((s) => (
            <div key={s.side} className={`tile standard standard--${s.side}`}>
              <span className={`tag tag--${s.side}`}>{s.channel}</span>
              <h3>{s.title}</h3>
              <ul>
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="note">{COPY.standards[1]}</p>
      </Panel>

      <Panel icon="list" title="After you apply" bodyClass="scroll" i={2}>
        <ol className="steps">
          {JOINING.map((s, i) => (
            <li key={s.label}>
              <span className="steps__n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.label}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <Link to="/path" className="more">
          From there, the path to Knight →
        </Link>
        <div className="actions">
          <a href={ORG.discord} {...ext} className="btn btn--primary">
            Join the Discord
          </a>
          <a href={ORG.rsi} {...ext} className="btn btn--ghost">
            Apply on RSI ↗
          </a>
        </div>
      </Panel>
    </div>
  );
}
