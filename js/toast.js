// Console-style notification, top-right.
import { ICONS } from './icons.js';

const el = () => document.getElementById('toast');
let timer = 0;

export function showToast(html, { icon = ICONS.hint, ms = 5000 } = {}) {
  const t = el();
  t.innerHTML = `${icon}<div>${html}</div>`;
  // next frame so the slide-in transition runs
  requestAnimationFrame(() => t.classList.add('is-on'));
  clearTimeout(timer);
  timer = setTimeout(hideToast, ms);
}

export function hideToast() {
  el().classList.remove('is-on');
}

const HINT_KEY = 'xmb.hintSeen';
export const CONTROLS_HINT =
  'Use <kbd>←</kbd><kbd>→</kbd><kbd>↑</kbd><kbd>↓</kbd> to move, <kbd>Enter</kbd> to open, or just click.';
export const TOUCH_HINT = 'Tap an icon to switch sections, then tap an item to open it.';

export function controlsHint() {
  return matchMedia('(hover: none)').matches ? TOUCH_HINT : CONTROLS_HINT;
}

export function maybeShowFirstVisitHint() {
  let seen = false;
  try { seen = localStorage.getItem(HINT_KEY) === '1'; } catch {}
  if (seen) return;
  setTimeout(() => showToast(controlsHint()), 700);
  try { localStorage.setItem(HINT_KEY, '1'); } catch {}
}
