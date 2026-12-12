// Console-style boot, following the PS3 startup:
//   black → a silver wave drifts in → name appears beside the wave →
//   the background fades up to the theme colour → name fades → menu appears.
// Skippable with any key, click or tap.
// Whether it plays is decided by the inline script in index.html (html.intro).

import { logotypeSVG } from './logotype.js';

const root = document.documentElement;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const ease = (t) => 1 - Math.pow(1 - t, 3);

// Animate a 0→1 value over `ms`, calling `set` each frame. Stops if `alive()` turns false.
function tween(ms, set, alive) {
  return new Promise((resolve) => {
    const t0 = performance.now();
    (function step(now) {
      if (!alive()) return resolve();
      const t = Math.min(1, (now - t0) / ms);
      set(ease(t));
      t < 1 ? requestAnimationFrame(step) : resolve();
    })(t0);
  });
}

export function playIntro({ wave, owner }) {
  if (!root.classList.contains('intro')) return Promise.resolve();

  const boot = document.getElementById('boot');
  const nameEl = document.getElementById('boot-name');
  const bootName = owner.name;
  // one drawing per word: a row on wide screens, stacked on phones
  const words = bootName.split(/\s+/).filter(Boolean).map((w) => logotypeSVG(w));
  if (words.every(Boolean)) { nameEl.innerHTML = words.join(''); nameEl.classList.add('is-drawn'); }
  else nameEl.textContent = bootName;          // a letter without a glyph: plain text fallback
  document.getElementById('boot-sub').textContent = owner.role.split('·')[0].trim();
  if (matchMedia('(hover: none)').matches) document.getElementById('boot-skip').textContent = 'Tap to skip';

  let skipped = false;
  const alive = () => !skipped;
  let finish;
  const done = new Promise((r) => { finish = r; });

  function cleanup() {
    removeEventListener('keydown', onSkip, true);
    removeEventListener('pointerdown', onSkip, true);
    wave.setBoot({ bg: 1, ribbons: 1 });
    root.classList.remove('intro', 'intro-reveal');
    boot.remove();
    try { sessionStorage.setItem('xmb.introSeen', '1'); } catch {}
    finish();
  }

  // Any input skips. Capture phase + stop, so the key doesn't also move the menu.
  function onSkip(e) {
    e.stopImmediatePropagation();
    if (e.type === 'keydown') e.preventDefault();
    if (skipped) return;
    skipped = true;
    wave.setBoot({ bg: 1, ribbons: 1 });
    root.classList.add('intro-reveal', 'intro-skip');
    setTimeout(() => { root.classList.remove('intro-skip'); cleanup(); }, 260);
  }
  addEventListener('keydown', onSkip, true);
  addEventListener('pointerdown', onSkip, true);

  (async () => {
    await wait(600);                     if (skipped) return;
    tween(1800, (k) => wave.setBoot({ ribbons: k }), alive);       // silver wave drifts in on black
    await wait(1400);                    if (skipped) return;
    boot.classList.add('name-on');                                   // name appears beside the wave
    await wait(1600);                    if (skipped) return;
    tween(1600, (k) => wave.setBoot({ bg: k }), alive);              // colour fades up behind it
    await wait(1400);                    if (skipped) return;
    boot.classList.add('name-off');                                  // name fades
    await wait(600);                     if (skipped) return;
    root.classList.add('intro-reveal');                              // menu, clock and badge appear
    await wait(1300);                    if (skipped) return;
    cleanup();
  })();

  return done;
}
