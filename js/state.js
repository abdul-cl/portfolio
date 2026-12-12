// Pure menu state. No DOM.
export const DEFAULT_CAT = 'projects';

const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

export function defaultState(categories) {
  const cat = Math.max(0, categories.findIndex(c => c.id === DEFAULT_CAT));
  return { cat, item: 0, open: false };
}

export function createState(categories, init) {
  const base = defaultState(categories);
  if (!init) return base;
  const cat = clamp(init.cat ?? base.cat, 0, categories.length - 1);
  const item = clamp(init.item ?? 0, 0, categories[cat].items.length - 1);
  return { cat, item, open: !!init.open };
}

export function move(state, categories, dir) {
  if (state.open) return state;
  let { cat, item } = state;
  if (dir === 'left' || dir === 'right') {
    const next = clamp(cat + (dir === 'left' ? -1 : 1), 0, categories.length - 1);
    if (next !== cat) { cat = next; item = 0; }
  } else if (dir === 'up' || dir === 'down') {
    item = clamp(item + (dir === 'up' ? -1 : 1), 0, categories[cat].items.length - 1);
  }
  return { cat, item, open: false };
}
