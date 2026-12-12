import { MEDIA } from '../../data/org.js';

// The mobiGlas interface sounds: public/media/sfx/<name>.mp3, cut from the org's own gameplay capture.
// `open` plays as the mobiGlas is projected, `select` when an app opens, `click` on other buttons and
// `hover` when the pointer reaches a control. Browsers only allow sound after the visitor has clicked
// or pressed a key, so anything earlier fails quietly.
const KEY = 'bvl-sound';
const VOLUME = { open: 0.7, select: 0.5, click: 0.5, hover: 0.6 };
const cache = {};

let on = true;
try {
  on = localStorage.getItem(KEY) !== 'off';
} catch {
  // No storage: sound stays on for this visit.
}

export const soundOn = () => on;

export function setSound(value) {
  on = value;
  try {
    localStorage.setItem(KEY, value ? 'on' : 'off');
  } catch {
    // Not remembered, that's all.
  }
}

export function play(name) {
  if (!on) return;
  const audio = (cache[name] ??= new Audio(`${MEDIA}sfx/${name}.mp3`));
  audio.volume = VOLUME[name];
  audio.currentTime = 0;
  audio.play().catch(() => {});
}

// Fetch the files ahead of the first interaction.
export function preload() {
  if (!on) return;
  for (const name of Object.keys(VOLUME)) {
    cache[name] ??= new Audio(`${MEDIA}sfx/${name}.mp3`);
    cache[name].preload = 'auto';
  }
}
