// Menu view: renders categories/items and positions them for a given state.
import { ICONS, itemIcon } from './icons.js';
import { esc } from './panels.js';

export function renderMenu(catsEl, categories) {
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
function geometry() {
  const small = matchMedia('(max-width: 700px)').matches;
  return small
    ? { below: 96, step: 58, focusExtra: 26, above: 34 }
    : { below: 112, step: 66, focusExtra: 28, above: 40 };
}

export function layoutMenu(catsEl, state) {
  const catW = parseFloat(getComputedStyle(catsEl.closest('.xmb') || document.documentElement)
    .getPropertyValue('--cat-w')) || 150;
  catsEl.style.transform = `translateX(${-state.cat * catW}px)`;
  const g = geometry();

  catsEl.querySelectorAll('.cat').forEach((catEl, ci) => {
    const focusCat = ci === state.cat;
    catEl.classList.toggle('is-focus', focusCat);
    const btn = catEl.querySelector('.cat-btn');
    btn.setAttribute('aria-expanded', String(focusCat));

    catEl.querySelectorAll('.item').forEach((itemEl, ii) => {
      const d = ii - (focusCat ? state.item : 0);
      let y;
      if (d === 0) y = g.below;
      else if (d > 0) y = g.below + g.focusExtra + d * g.step;
      else y = -g.above + (d + 1) * g.step - g.step;
      itemEl.style.transform = `translateY(${y}px)`;
      const isFocus = focusCat && d === 0;
      itemEl.classList.toggle('is-focus', isFocus);
      itemEl.classList.toggle('is-above', focusCat && d < 0);
      itemEl.classList.toggle('is-far-above', focusCat && d < -1);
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
