import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import Nav, { LockIcon } from '../components/Nav.jsx';
import { EncounterPlayer, LoopVideo, Reveal } from '../components/media.jsx';
import {
  DISCIPLINES,
  DISTINCTION,
  ENCOUNTERS,
  EVENT_TYPES,
  FAQ,
  JOINING,
  LOOKING_FOR,
  MEDIA,
  ORG,
  PATH,
  PILLARS,
  SCHEDULE,
  STANDARDS,
} from '../data/org.js';
import '../styles/landing.css';

const ext = { target: '_blank', rel: 'noopener noreferrer' };

function SectionHead({ index, label, title, children }) {
  return (
    <Reveal className="head">
      <span className="eyebrow">
        <b>{index}</b> {label}
      </span>
      <h2>{title}</h2>
      {children && <p className="head__lead">{children}</p>}
    </Reveal>
  );
}

function Hero() {
  return (
    <section id="top" className="hero">
      <LoopVideo name="loop" className="hero__video" />
      <div className="hero__shade" aria-hidden="true" />
      <img src={`${MEDIA}mark.webp`} alt="" className="hero__sigil" width="600" height="858" aria-hidden="true" />
      <div className="hero__inner wrap">
        <span className="eyebrow hero__eyebrow">
          <i className="beacon" aria-hidden="true" />
          Recruiting · Star Citizen PvP org · [{ORG.sid}]
        </span>
        <h1 className="hero__title">
          <span className="sr-only">{ORG.name}: </span>
          <span>{ORG.motto[0]}</span> <em>{ORG.motto[1]}</em>
        </h1>
        <p className="hero__lead">{ORG.lead}</p>
        <div className="actions">
          <a href={ORG.discord} {...ext} className="btn btn--primary btn--lg">
            Join the Discord
          </a>
          <a href={ORG.rsi} {...ext} className="btn btn--ghost btn--lg">
            RSI org page ↗
          </a>
        </div>
      </div>
      <dl className="hero__facts wrap">
        {ORG.facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

// The pillars cycle on their own while the section is on screen. The progress bar's CSS animation
// is the timer: when it ends, the next pillar becomes active. Scrolling away, hovering or focusing the
// list pauses it (CSS, in landing.css), and choosing a pillar stops the cycle for good. Reduced motion turns the bar, and so the cycle, off.
function About() {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [chosen, setChosen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const choose = (i) => {
    setActive(i);
    setChosen(true);
  };

  return (
    <section id="about" className="section wrap">
      <SectionHead index="01" label="Doctrine" title="What we stand for">
        We fight hard targets and well-defended objectives, and we use whatever works to win. No roleplay here, and
        full respect for those who do.
      </SectionHead>
      <Reveal className={`pillars${inView ? '' : ' is-held'}`}>
        <ol ref={ref} className="pillars__list">
          {PILLARS.map((p, i) => (
            <li key={p.title}>
              <button
                type="button"
                className={`pillar${active === i ? ' is-active' : ''}`}
                aria-pressed={active === i}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => choose(i)}
              >
                <span className="pillar__n">0{i + 1}</span>
                <span className="pillar__body">
                  <strong>{p.title}</strong>
                  <span>{p.text}</span>
                </span>
                {active === i && !chosen && (
                  <span
                    className="pillar__timer"
                    aria-hidden="true"
                    onAnimationEnd={() => setActive((i + 1) % PILLARS.length)}
                  />
                )}
              </button>
            </li>
          ))}
        </ol>
        <div className="pillars__screen frame">
          {PILLARS.map((p, i) => (
            <LoopVideo key={p.clip} name={p.clip} active={active === i} className={active === i ? 'is-active' : ''} />
          ))}
          <span className="pillars__caption">
            <i className="beacon" aria-hidden="true" />
            {PILLARS[active].caption}
          </span>
        </div>
      </Reveal>
    </section>
  );
}

function Recruit() {
  return (
    <section id="recruit" className="section wrap">
      <SectionHead index="02" label="Recruitment" title="What we look for">
        Skill can be trained. Fit can’t. Every new member is reviewed month by month on how they play with the people
        around them.
      </SectionHead>

      <Reveal as="ul" className="want__list">
        {LOOKING_FOR.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </Reveal>

      <div className="standards">
        <Reveal className="standards__text">
          <h3>Two standards, one org</h3>
          <p className="muted">
            BlightVeil runs everything from ultra-competitive to casually competitive play, because what people want
            changes day to day. Every channel and event in the Discord is marked blue or red, and the one you are in
            sets the standard you are held to.
          </p>
          <p className="note">
            Either way, every game is held to BlightVeil’s basic combat comms, plays to win, and uses the meta.
          </p>
        </Reveal>
        {STANDARDS.map((s) => (
          <Reveal key={s.side} className={`card standard standard--${s.side}`}>
            <span className={`tag tag--${s.side}`}>{s.channel}</span>
            <h4>{s.title}</h4>
            <ul>
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <Reveal className="joining">
        <h3>After you apply</h3>
        <ol className="joining__steps">
          {JOINING.map((s, i) => (
            <li key={s.label}>
              <span className="joining__n">{String(i + 1).padStart(2, '0')}</span>
              <h4>{s.label}</h4>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <a href="#path" className="joining__next">
          From there, the path to Knight ↓
        </a>
      </Reveal>
    </section>
  );
}

function StepDetail({ step, className }) {
  return (
    <div className={`step-detail step-detail--${step.side} ${className}`}>
      <span className="step-detail__rank">
        {step.rank} · {step.title}
      </span>
      <ul>
        {step.detail.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
    </div>
  );
}

// Selecting a step opens its full requirements: in a panel under the track on wide screens, and
// inline under the step when the track runs vertically. CSS shows one or the other.
function Path() {
  const [open, setOpen] = useState(0);
  return (
    <section id="path" className="section section--band">
      <div className="wrap">
        <SectionHead index="03" label="Progression" title="From Conscript to Knight">
          Two bodies, one org. The Legion is where everyone starts and where most stay. The Knights are the few who
          take the competitive side seriously and are first to represent BlightVeil in structured small-scale fights.
        </SectionHead>

        <Reveal className="pathway">
          <ol className="path">
            {PATH.map((s, i) => (
              <li
                key={s.title}
                className={`step step--${s.side}${open === i ? ' is-open' : ''}`}
                style={{ '--i': i }}
              >
                <span className="step__rank">{s.rank}</span>
                <span className="step__node" aria-hidden="true" />
                <h3>
                  <button type="button" className="step__btn" aria-expanded={open === i} onClick={() => setOpen(i)}>
                    {s.title}
                  </button>
                </h3>
                <p>{s.text}</p>
                {s.stop && <span className="step__stop">{s.stop}</span>}
                {open === i && <StepDetail step={s} className="step-detail--inline" />}
              </li>
            ))}
          </ol>
          <StepDetail step={PATH[open]} className="step-detail--panel" />
        </Reveal>

        <div className="split">
          <Reveal className="split__col">
            <h3>Four disciplines</h3>
            <p className="muted">
              Past Legionnaire you name a main discipline. Specializations break each one into roles with their own
              training and a practical bar to pass.
            </p>
            <p className="note">
              Hold specializations across disciplines and you are a Multispecialist. Some combinations unlock roles of
              their own: Helmsman needs Brawler from Pilot and ATG from Crewman.
            </p>
          </Reveal>
          <Reveal as="ul" className="disciplines">
            {DISCIPLINES.map((d) => (
              <li key={d.name} className="card">
                <span className="tag tag--muted">{d.kind}</span>
                <h4>{d.name}</h4>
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
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Operations() {
  return (
    <section id="operations" className="section wrap">
      <SectionHead index="04" label="Operations" title="What we run">
        From a casual night of missions to fifty-a-side wargames. Events usually last between an hour and a half and
        four hours.
      </SectionHead>
      <div className="ops">
        <Reveal as="ul" className="ops__types">
          {EVENT_TYPES.map((e, i) => (
            <li key={e.name}>
              <span className="ops__n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{e.name}</h3>
              <p>{e.text}</p>
            </li>
          ))}
        </Reveal>
        <Reveal className="ops__side">
          <div className="card card--glow">
            <span className="eyebrow">When we play</span>
            <table className="schedule">
              <tbody>
                {SCHEDULE.map((s) => (
                  <tr key={s.day}>
                    <th scope="row">{s.day}</th>
                    <td>{s.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="fine">Usual start times, US Eastern. The live calendar is in the Discord.</p>
          </div>
          <div className="card">
            <span className="eyebrow">The split</span>
            <p className="bigstat">
              0<small>shares taken by the org</small>
            </p>
            <p className="fine">Everyone who wants a share of an operation’s profits gets an equal one.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function BookOfBlood() {
  const [current, setCurrent] = useState(ENCOUNTERS[0].id);
  const entry = ENCOUNTERS.find((e) => e.id === current);
  return (
    <section id="book-of-blood" className="section section--blood">
      <div className="wrap">
        <SectionHead index="05" label="Combat encounters" title="The Book of Blood">
          Where we catalogue our battles and encounters with other groups. Pick an entry to watch it.
        </SectionHead>
        <Reveal className="book">
          <div className="book__player frame">
            <div className="player">
              <EncounterPlayer entry={entry} />
            </div>
            <div className="book__meta">
              <span className="tag">{entry.kind}</span>
              <h3>{entry.title}</h3>
              <p>{entry.text}</p>
              {entry.credit && <p className="fine">{entry.credit}</p>}
            </div>
          </div>
          <ol className="book__list">
            {ENCOUNTERS.map((e, i) => (
              <li key={e.id}>
                <button
                  type="button"
                  className={`entry${e.id === current ? ' is-active' : ''}`}
                  aria-pressed={e.id === current}
                  onClick={() => setCurrent(e.id)}
                >
                  <span className="entry__n">{String(i + 1).padStart(3, '0')}</span>
                  <span className="entry__body">
                    <strong>{e.title}</strong>
                    <span>
                      {e.kind} · {e.versus}
                    </span>
                  </span>
                  <span className="entry__go" aria-hidden="true">
                    ▶
                  </span>
                </button>
              </li>
            ))}
            <li className="entry entry--pending">
              <span className="entry__n">···</span>
              <span className="entry__body">
                <strong>More entries to come</strong>
                <span>Battle reports are being moved over from the Discord.</span>
              </span>
            </li>
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="section wrap">
      <SectionHead index="06" label="Field manual" title="Questions we get asked" />
      <Reveal className="faq">
        {FAQ.map((f) => (
          <details key={f.q} name="faq">
            <summary>
              <span>{f.q}</span>
              <i aria-hidden="true" />
            </summary>
            <div className="faq__a">
              {f.a.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {f.table && (
                <div className="levels" role="table" aria-label="Nominations needed for each Distinction Level">
                  {DISTINCTION.map((n, i) => (
                    <div key={n} role="row">
                      <span role="rowheader">Lv {i + 1}</span>
                      <b role="cell">{n}</b>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </details>
        ))}
      </Reveal>
    </section>
  );
}

function Support() {
  return (
    <section id="support" className="section wrap">
      <Reveal className="support card">
        <div>
          <span className="eyebrow">Support the org</span>
          <h3>Help us show the fights</h3>
          <p>
            Patreon and Ko-fi pay for professional video and graphics on the BlightVeil channel. Earnings and spending
            are reported to members every quarter. No one is obliged: your time playing with us is what we value most.
          </p>
        </div>
        <div className="actions">
          <a href={ORG.kofi} {...ext} className="btn btn--ghost">
            Ko-fi ↗
          </a>
          <a href={ORG.patreon} {...ext} className="btn btn--ghost">
            Patreon ↗
          </a>
        </div>
      </Reveal>
    </section>
  );
}

function Enlist() {
  return (
    <section id="enlist" className="enlist">
      <Reveal className="wrap enlist__inner">
        <img src={`${MEDIA}mark.webp`} alt="" width="600" height="858" className="enlist__mark" />
        <h2>
          Enlist <em>here</em>
        </h2>
        <p>Apply through the Discord. You join as a Conscript, and the rest is up to you.</p>
        <div className="actions">
          <a href={ORG.discord} {...ext} className="btn btn--primary btn--lg">
            Join the Discord
          </a>
          <a href={ORG.rsi} {...ext} className="btn btn--ghost btn--lg">
            Apply on RSI ↗
          </a>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <img src={`${MEDIA}logo.webp`} alt={ORG.name} width="1800" height="775" className="footer__logo" />
        <nav className="footer__links" aria-label="Links">
          <a href={ORG.discord} {...ext}>
            Discord
          </a>
          <a href={ORG.rsi} {...ext}>
            RSI
          </a>
          <a href={ORG.kofi} {...ext}>
            Ko-fi
          </a>
          <a href={ORG.patreon} {...ext}>
            Patreon
          </a>
          <Link to="/members">
            <LockIcon /> Members area
          </Link>
        </nav>
        <p className="fine">
          An unofficial Star Citizen fan site, not affiliated with the Cloud Imperium group of companies. Star Citizen®
          and Roberts Space Industries® are trademarks of their respective owners.
        </p>
      </div>
    </footer>
  );
}

export default function Landing() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Recruit />
        <Path />
        <Operations />
        <BookOfBlood />
        <Faq />
        <Support />
        <Enlist />
      </main>
      <Footer />
    </>
  );
}
