// Menu view: renders categories/items and positions them for a given state.
import { ICONS, itemIcon } from './icons.js';
import { esc } from './panels.js';

export function renderMenu(catsEl, categories) {
  catsEl.style.setProperty('--cat-count', categories.length);   // phones size the row from this
  catsEl.innerHTML = categories.map((c, ci) => `
    <div class="cat" data-cat="${ci}" style="--i:${ci}">
      <button class="cat-btn" type="button" role="menuitem" tabindex="-1" data-cat="${ci}" aria-haspopup="menu" aria-label="${esc(c.label)}">
        <span class="cat-icon">${ICONS[c.icon] || ICONS.panel}</span>
        <span class="cat-label">${esc(c.label)}</span>
      </button>
      <div class="items" role="menu" aria-label="${esc(c.label)}">
        ${c.items.map((it, ii) => `
          <button class="item" type="button" role="menuitem" tabindex="-1" data-cat="${ci}" data-item="${ii}">
            <span class="item-icon">${itemIcon(it)}</span>
            <span class="item-text">
              <span class="item-label">${esc(it.label)}<span class="item-state" data-state="${esc(it.action || '')}"></span></span>
              <span class="item-sub">${esc(it.sub || '')}</span>
            </span>
          </button>`).join('')}
      </div>
    </div>`).join('');
}

// Vertical geometry (px) relative to the category row.
export const GEOMETRY = {
  compact: { below: 88, step: 56, focusExtra: 22 },          // phones
  wide: { below: 112, step: 66, focusExtra: 28, above: 40 },  // everything else
};
export const COMPACT_QUERY = '(max-width: 700px)';   // keep in step with the phone block in css/xmb.css

// Where item `i` sits (px below the category row) when item `focus` is selected.
// Phones: a plain list under the row, so every item can be tapped.
// Wider screens: the console layout, where earlier items move up above the row.
export function itemY(i, focus, g, compact) {
  if (compact) return g.below + i * g.step + (i > focus ? g.focusExtra : 0);
  const d = i - focus;
  if (d === 0) return g.below;
  if (d > 0) return g.below + g.focusExtra + d * g.step;
  return -g.above + d * g.step;
}

export function layoutMenu(catsEl, state) {
  const compact = matchMedia(COMPACT_QUERY).matches;
  const g = compact ? GEOMETRY.compact : GEOMETRY.wide;
  if (compact) {
    catsEl.style.transform = 'none';   // phones: every section icon is on screen, nothing slides
  } else {
    const catW = parseFloat(getComputedStyle(catsEl).getPropertyValue('--cat-w')) || 150;
    catsEl.style.transform = `translateX(${-state.cat * catW}px)`;
  }

  catsEl.querySelectorAll('.cat').forEach((catEl, ci) => {
    const focusCat = ci === state.cat;
    catEl.classList.toggle('is-focus', focusCat);
    const btn = catEl.querySelector('.cat-btn');
    btn.setAttribute('aria-expanded', String(focusCat));

    catEl.querySelectorAll('.item').forEach((itemEl, ii) => {
      const focus = focusCat ? state.item : 0;
      itemEl.style.transform = `translateY(${itemY(ii, focus, g, compact)}px)`;
      const isFocus = focusCat && ii === state.item;
      itemEl.classList.toggle('is-focus', isFocus);
      itemEl.classList.toggle('is-above', !compact && focusCat && ii < state.item);
      itemEl.tabIndex = isFocus ? 0 : -1;
      itemEl.setAttribute('aria-hidden', String(!focusCat));
    });
  });
}

export function focusedItemEl(catsEl, state) {
  return catsEl.querySelector(`.item[data-cat="${state.cat}"][data-item="${state.item}"]`);
}

export function setItemState(catsEl, action, text) {
  catsEl.querySelectorAll(`.item-state[data-state="${action}"]`).forEach((el) => {
    el.textContent = text ? ` ${text}` : '';
  });
}
