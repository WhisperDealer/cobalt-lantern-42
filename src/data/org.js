// Everything the landing page says about the org lives here, so copy edits don't touch components.
// Sources: arch-docs/discord-content, the RSI org page, and the BlightVeil section of zenematics.com.

export const MEDIA = `${import.meta.env.BASE_URL}media/`;

export const ORG = {
  name: 'BlightVeil',
  sid: 'BVL',
  motto: ['By any means,', 'we prosper.'],
  lead: 'A competitive Star Citizen PvP org that plays to win. We are meta-players, not roleplayers: the strongest fits, the sharpest tactics, and a crew that values your time.',
  discord: 'https://discord.gg/blightveil',
  rsi: 'https://robertsspaceindustries.com/orgs/BVL',
  patreon: 'https://patreon.com/BlightVeil',
  kofi: 'https://ko-fi.com/blightveil',
  // RSI org page, December 2026.
  facts: [
    { label: 'Spectrum ID', value: 'BVL' },
    { label: 'Archetype', value: 'Syndicate' },
    { label: 'Focus', value: 'PvP' },
    { label: 'Roster', value: '200+' },
  ],
};

// The mobiGlas apps: one per route, in dock order. `label` is the dock button, `title` the page heading,
// `lead` the app's intro line.
export const APPS = [
  { id: 'home', path: '/', label: 'Home', title: 'Home' },
  {
    id: 'doctrine',
    path: '/doctrine',
    label: 'Doctrine',
    title: 'What we stand for',
    lead: 'We fight hard targets and well-defended objectives, and we use whatever works to win. No roleplay here, and full respect for those who do.',
  },
  {
    id: 'joining',
    path: '/joining',
    label: 'Joining',
    title: 'What we look for',
    lead: 'Skill can be trained. Fit can’t. Every new member is reviewed month by month on how they play with the people around them.',
  },
  {
    id: 'path',
    path: '/path',
    label: 'Path',
    title: 'From Conscript to Knight',
    lead: 'Two bodies, one org. The Legion is where everyone starts and where most stay. The Knights are the few who take the competitive side seriously and are first to represent BlightVeil in structured small-scale fights.',
  },
  {
    id: 'operations',
    path: '/operations',
    label: 'Ops',
    title: 'What we run',
    lead: 'From a casual night of missions to fifty-a-side wargames. Events usually last between an hour and a half and four hours.',
  },
  {
    id: 'blood',
    path: '/book-of-blood',
    label: 'Blood',
    title: 'The Book of Blood',
    lead: 'Where we catalogue our battles and encounters with other groups. Pick an entry to watch it.',
  },
  { id: 'faq', path: '/faq', label: 'Manual', title: 'Questions we get asked' },
  {
    id: 'support',
    path: '/support',
    label: 'Support',
    title: 'Help us show the fights',
    lead: 'Patreon and Ko-fi pay for professional video and graphics on the BlightVeil channel. Earnings and spending are reported to members every quarter. No one is obliged: your time playing with us is what we value most.',
  },
  { id: 'members', path: '/members', label: 'Members', title: 'Members area' },
];

export const app = (id) => APPS.find((a) => a.id === id);

// Shorter passages the apps show around the lists below.
export const COPY = {
  enlist: 'Apply through the Discord. You join as a Conscript, and the rest is up to you.',
  standards: [
    'BlightVeil runs everything from ultra-competitive to casually competitive play, because what people want changes day to day. Every channel and event in the Discord is marked blue or red, and the one you are in sets the standard you are held to.',
    'Either way, every game is held to BlightVeil’s basic combat comms, plays to win, and uses the meta.',
  ],
  disciplines: [
    'Past Legionnaire you name a main discipline. Specializations break each one into roles with their own training and a practical bar to pass.',
    'Hold specializations across disciplines and you are a Multispecialist. Some combinations unlock roles of their own: Helmsman needs Brawler from Pilot and ATG from Crewman.',
  ],
  schedule: 'Usual start times, US Eastern. The live calendar is in the Discord.',
  split: 'Everyone who wants a share of an operation’s profits gets an equal one.',
  pending: ['More entries to come', 'Battle reports are being moved over from the Discord.'],
  legal: 'An unofficial Star Citizen fan site, not affiliated with the Cloud Imperium group of companies. Star Citizen® and Roberts Space Industries® are trademarks of their respective owners.',
};

export const PILLARS = [
  {
    title: 'Meta, not roleplay',
    text: 'Efficient strategies, optimal tactics, effective play. Every fight is a problem to solve.',
    clip: 'dogfight',
    caption: 'Dogfights',
  },
  {
    title: 'Always improving',
    text: 'Sharper flying and tighter calls, and new plans the moment a patch moves the meta.',
    clip: 'fleet',
    caption: 'Fleet fights',
  },
  {
    title: 'Respect in the ranks',
    text: 'Camaraderie first. Every member is treated with respect, whatever their rank.',
    clip: 'loop',
    caption: 'Wing work',
  },
  {
    title: 'The honourable villain',
    text: 'Other orgs will view our tactics with disdain. We wear it.',
    clip: 'boarding',
    caption: 'Boarding',
  },
];

export const LOOKING_FOR = [
  'You pull your own weight and work well in a group.',
  'You want to win, and you want to get better at it.',
  'You take feedback in the moment and give it the same way.',
  'You treat every member with respect, whatever their rank.',
];

export const DISCIPLINES = [
  { name: 'Pilot', kind: 'Combat', text: 'Fighters and interceptors.', specs: ['Striker', 'Brawler'] },
  { name: 'Infantry', kind: 'Combat', text: 'Boots on the ground and on the deck.', specs: ['CQB', 'LRS'] },
  { name: 'Crewman', kind: 'Combat + logistics', text: 'Multi-crew ships and their stations.', specs: ['ATG'] },
  { name: 'Support', kind: 'Combat + logistics', text: 'The work that keeps an operation running.', specs: [] },
];

// The path from first day to Knight. `side` picks the Legion (blue) or Knight (red) colour.
// `text` is the one-liner on the track; `detail` is what opens when a step is selected.
// Sources: skill-progression.txt and how-do-I-join-the-knights.txt.
export const PATH = [
  {
    side: 'legion',
    rank: 'LM9',
    title: 'Conscript',
    text: 'Everyone joins here. Members are reviewed every month for cultural fit.',
    detail: [
      'Everyone joins BlightVeil at LM9.',
      'Every month, members are reviewed for cultural fit.',
      'Deemed a fit, you progress to Legionnaire. There is no fixed timeline.',
    ],
  },
  {
    side: 'legion',
    rank: 'LM7',
    title: 'Legionnaire',
    text: 'A full member of the BlightVeil Legion. You pick your main discipline.',
    detail: [
      'A full member of the BlightVeil Legion.',
      'Designate your main discipline: Pilot, Infantry, Crewman or Support. You need one to rank up past LM7.',
    ],
  },
  {
    side: 'legion',
    rank: 'LM5',
    title: 'Standards',
    text: 'Perform to your discipline’s standards consistently. Ranks above this mean performing beyond them.',
    detail: [
      'Every discipline has standards: the basic knowledge everyone in it is expected to know. Infantry’s BIP is one example.',
      'Perform to them consistently and you rank up to LM5.',
      'Ranking up beyond LM5 means consistently performing above the standards.',
    ],
  },
  {
    side: 'legion',
    rank: 'SPEC',
    title: 'Specialist',
    text: 'Pass the practical bar for a specialization, attested by a qualified member who has seen you do it under pressure.',
    detail: [
      'Specializations break a discipline into roles, like Striker for pilots flying interceptor-tuned ships. Each has its own trainings and documents.',
      'To pass the bar, play the role with BlightVeil until a qualified member can attest that you perform all of its concepts in difficult situations, regularly.',
      'None are mandatory, but versatility is valued: not every location suits LRS, so holding CQB as well makes you more useful.',
      'Combat specializations are required for the most competitive parts of the org.',
    ],
  },
  {
    side: 'legion',
    rank: 'CRKD',
    title: 'Cracked',
    text: 'Hold both chosen specializations of a combat discipline, then pass a test of mechanical skill.',
    stop: 'Many stop here, and that’s fine.',
    detail: [
      'Only the combat disciplines, Pilot and Infantry, have a Cracked role.',
      'Pilots: hold Striker and Brawler, then show you can beat another Cracked pilot at least half the time. You submit two unlisted videos covering ten or more duels, and the best pilots review them and vote. If a vote fails, you should get feedback.',
      'Infantry: hold CQB and LRS, then show the Infantry Knight leads your mechanical skill, on stream or video.',
      'If you have great aim or win your 1v1s but the Knight requirements feel like a lot, this is a good place to stop. You are here to have fun, and that doesn’t only come from winning.',
    ],
  },
  {
    side: 'knight',
    rank: 'KM8',
    title: 'Squire',
    text: 'Cracked in a discipline and sponsored by a senior Knight. A 30-day trial where you learn the job on the job.',
    detail: [
      'Be Cracked in Pilot or Infantry, then ask a senior Knight to sponsor you.',
      'Sponsorship is a 30-day trial where you learn on the job. Your sponsor drills in the teamwork and how to make it work.',
      'It is also your chance to feel how Knights are treated.',
    ],
  },
  {
    side: 'knight',
    rank: 'KM7',
    title: 'Knight',
    text: 'After 30 days the Knights discuss and vote. Pass, and you are one of them.',
    detail: [
      'When the 30 days are up, all the Knights discuss and vote on whether they want you as a fellow Knight.',
      'What sets a Knight apart from a Cracked player is teamwork: consistently great comms, playing for the team, and accountability.',
      'Knights are the first to represent BlightVeil in structured small-scale fights.',
    ],
  },
  {
    side: 'knight',
    rank: 'KM3+',
    title: 'The Epitome',
    text: 'Reserved for Knights who are Cracked in both combat disciplines.',
    detail: [
      'Past Knight, promotion comes from doing more Knight work, the Knight way.',
      'KM3 and above can only be granted to Knights who are Cracked in both Pilot and Infantry.',
    ],
  },
];

// The two standards, from wgat-blue-red-channels.txt; the Knight list adds the four things
// skill-progression.txt says set a Knight apart from a Cracked player.
export const STANDARDS = [
  {
    side: 'legion',
    channel: 'Blue channels',
    title: 'What the Legion expects',
    points: [
      'You are working towards standard skill in your main discipline.',
      'After-action briefings to work on points of improvement.',
      'Comms split between disciplines.',
    ],
  },
  {
    side: 'knight',
    channel: 'Red channels',
    title: 'What the Knights expect',
    points: [
      'You know when the meta is necessary.',
      'Direct, instant feedback, given and taken on the spot.',
      'Consistently great comms, combined across disciplines.',
      'You play for the team: rez the downed teammate before you chase the 3-piece.',
      'Accountability.',
    ],
  },
];

// What happens after someone applies, from skill-progression.txt.
export const JOINING = [
  { label: 'Apply', text: 'Join the Discord and apply through it, or apply on the RSI org page.' },
  { label: 'Conscript · LM9', text: 'Everyone starts here. Play with the org and get to know the people around you.' },
  { label: 'Monthly review', text: 'Every month, members are reviewed for cultural fit: how you play with the people around you.' },
  {
    label: 'Legionnaire · LM7',
    text: 'Deemed a fit, you become a full member of the BlightVeil Legion and pick your main discipline. There is no fixed timeline.',
  },
];

export const EVENT_TYPES = [
  { name: 'Skirmish', text: 'A small battle against another group, usually one theatre of combat. Under 20 BlightVeil operatives.' },
  { name: 'Operation', text: 'A serious, organised endeavour where the branches work together to achieve objectives.' },
  { name: 'OvO', text: 'One org against another, planned in advance. Roughly 20 to 40 a side, with clear victory objectives.' },
  { name: 'Wargame', text: 'A multi-org battle. Up to 50 a side over 2 to 3 hours, with one or more objectives and minimal rules.' },
  { name: 'Practice', text: 'Scenarios and Arena Commander: a chance to use the skills you trained.' },
  { name: 'Training', text: 'An instructor or two teach a skill to those who are new to it or need a refresher.' },
  { name: 'Casual', text: 'Missions, another game, or casual murder in the ’verse.' },
];

// Times are US Eastern. The Discord post these came from is marked as a work in progress.
export const SCHEDULE = [
  { day: 'Weekdays', time: '8–10 PM ET', note: 'Start time' },
  { day: 'Weekdays · EU', time: '3 PM ET', note: 'EU-friendly start' },
  { day: 'Saturday', time: '3–5 PM ET', note: 'Start time' },
  { day: 'Sunday', time: '2–7 PM ET', note: 'Start time' },
];

// The Book of Blood: battles and encounters with other groups.
// `youtube` entries play in an embed from `start` seconds; `video` entries are local files in public/media.
export const ENCOUNTERS = [
  {
    id: 'fight-or-flight-2956',
    kind: 'Tournament',
    title: 'Fight or Flight 2956',
    versus: 'Top 8',
    text: 'BlightVeil in the top 8 of ATMO esports’ Star Citizen dogfighting tournament, from the moment the fight starts.',
    credit: 'Stream by ATMO esports',
    youtube: 'Ax_yNxI4ZUI',
    start: 345,
    poster: 'tourney.jpg',
  },
  {
    id: 'hyperion',
    kind: 'Battle report',
    title: 'BlightVeil vs Hyperion',
    versus: 'Hyperion',
    text: 'The reel from our engagement with Hyperion.',
    video: 'reel.mp4',
    poster: 'reel.webp',
  },
];

export const DISTINCTION = [3, 7, 15, 25, 35, 50, 65, 85, 105, 150];

export const FAQ = [
  {
    q: 'If I pick a specialty, does it limit what I can play?',
    a: [
      'No. A specialty has no bearing on what you can do in an event or in Star Citizen generally. A pilot specialist can go mining; a tradesman specialist can fight as infantry.',
      'It shows the org which skill sets you are dedicated to, so you can be pinged when an event needs them. If you pick one, be able to pull your weight in that role.',
    ],
  },
  {
    q: 'How is the money split after an operation?',
    a: [
      'At the end of an operation the leader asks who wants a share of the profits. Everyone who says yes gets one equal share. The org takes nothing.',
      'Funds go out on the spot, or the next day if people have logged off. If you need yours sooner, message a High Council member.',
    ],
  },
  {
    q: 'What if I leave an operation early?',
    a: ['Ask for your share before you leave. If you don’t, none is owed, though we often reach out anyway.'],
  },
  {
    q: 'How do I join the Knights?',
    a: [
      'Earn Cracked in Infantry or Pilot, then ask a senior Knight to sponsor you. That makes you a Squire for 30 days, after which the Knights vote.',
      'What sets a Knight apart from a Cracked player is teamwork: consistently great comms, playing for the team, and accountability.',
    ],
  },
  {
    q: 'What does it take to be Cracked?',
    a: [
      'Pilots: hold the Striker and Brawler specializations, then show you can beat another Cracked pilot at least half the time. You submit two unlisted videos covering ten or more duels for review.',
      'Infantry: hold the LRS and CQB specializations, then stream your mechanical skill to the Infantry Knight leaders.',
    ],
  },
  {
    q: 'What are Distinction Levels?',
    a: [
      'Ten levels awarded for feat nominations from a BlightVeil leader: impressive or difficult things done in any kind of play. One nomination per feat, and nominations carry over from level to level.',
    ],
    table: true,
  },
];
