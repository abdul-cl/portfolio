// Hash <-> state. No DOM.
import { defaultState } from './state.js';

// Old category ids that still work in links (the Projects category used to be 'games').
const ALIASES = { games: 'projects' };

function safeDecode(s) {
  try { return decodeURIComponent(s); } catch { return ''; }
}

export function parseHash(hash, categories) {
  const fallback = defaultState(categories);
  const raw = safeDecode(String(hash || '').replace(/^#\/?/, ''));
  if (!raw) return fallback;
  const [rawCat, itemId] = raw.split('/');
  const catId = ALIASES[rawCat] || rawCat;
  const cat = categories.findIndex(c => c.id === catId);
  if (cat < 0) return fallback;
  if (!itemId) return { cat, item: 0, open: false };
  const item = categories[cat].items.findIndex(i => i.id === itemId);
  if (item < 0) return fallback;
  return { cat, item, open: categories[cat].items[item].kind === 'panel' };
}

export function toHash(state, categories) {
  const c = categories[state.cat];
  if (!c) return '';
  if (!state.open) return `#${c.id}`;
  return `#${c.id}/${c.items[state.item].id}`;
}
