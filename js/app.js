import { content, THEMES } from './content.js';
import { move } from './state.js';
import { parseHash, toHash } from './router.js';
import { renderMenu, layoutMenu, focusedItemEl, setItemState } from './menu.js';
import { panelHTML, themeHTML } from './panels.js';
import { startWave } from './wave.js';
import { showToast, maybeShowFirstVisitHint, controlsHint } from './toast.js';
import { ICONS } from './icons.js';
import { playIntro } from './intro.js';

const cats = content.categories;
const { owner } = content;
const $ = (id) => document.getElementById(id);
const catsEl = $('cats');
const panel = $('panel');
const panelBody = $('panel-body');
const scrim = $('scrim');
const baseTitle = document.title;

// ── Settings (persisted) ──────────────────────────────
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} },
};
const osReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
let retro = store.get('xmb.retro') !== '0';
let reduceMotion = store.get('xmb.reduceMotion') === null ? osReduced : store.get('xmb.reduceMotion') === '1';
let themeId = THEMES.some((t) => t.id === store.get('xmb.theme')) ? store.get('xmb.theme') : THEMES[0].id;
const theme = () => THEMES.find((t) => t.id === themeId);

const introOn = document.documentElement.classList.contains('intro');
const wave = startWave($('wave'), {
  a: theme().a, b: theme().b, reduced: reduceMotion,
  bg: introOn ? 0 : 1, ribbons: introOn ? 0 : 1,   // the boot intro fades these up
  retro,
});

function applyTheme() {
  const t = theme();
  document.documentElement.style.setProperty('--theme-a', t.a);
  document.documentElement.style.setProperty('--theme-b', t.b);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t.a);
  wave.setColors(t.a, t.b);
  setItemState(catsEl, 'theme', t.label);
}
function applyRetro() {
  document.documentElement.classList.toggle('retro', retro);
  wave.setRetro(retro);
  setItemState(catsEl, 'retro', retro ? 'On' : 'Off');
}
function applyMotion() {
  document.documentElement.classList.toggle('reduce-motion', reduceMotion);
  wave.setReduced(reduceMotion);
  setItemState(catsEl, 'motion', reduceMotion ? 'On' : 'Off');
}

// ── Owner HUD ─────────────────────────────────────────
$('owner-name').textContent = owner.name;
$('owner-role').textContent = owner.role;
const avatar = $('avatar');
if (owner.photo) avatar.style.backgroundImage = `url("${owner.photo}")`;
else avatar.textContent = owner.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
const resumeLink = $('resume-link');
if (owner.resume) resumeLink.href = owner.resume; else resumeLink.remove();

function tickClock() {
  const d = new Date();
  $('clock').textContent =
    `${d.getMonth() + 1}/${d.getDate()}  ${d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`;
  $('clock').dateTime = d.toISOString();
}
tickClock();
setInterval(tickClock, 15000);

// ── State ─────────────────────────────────────────────
let state = parseHash(location.hash, cats);
let panelOpen = false;          // what the DOM currently shows
let pushedPanel = false;        // did we push a history entry for the open panel?
let closing = false;            // history.back() sent, popstate not yet arrived

renderMenu(catsEl, cats);
applyTheme();
applyMotion();
applyRetro();

const currentItem = () => cats[state.cat].items[state.item];

function announce() {
  $('announcer').textContent = `${cats[state.cat].label}: ${currentItem().label}`;
}

function render({ focus = true } = {}) {
  layoutMenu(catsEl, state);
  if (focus && !panelOpen) focusedItemEl(catsEl, state)?.focus({ preventScroll: true });
  announce();
}

function setState(next) {
  if (next.cat === state.cat && next.item === state.item && next.open === state.open) return;
  state = next;
  history.replaceState(null, '', toHash(state, cats) || '#');
  render();
}

// ── Panels ────────────────────────────────────────────
function showPanel(html, title) {
  panelBody.innerHTML = html;
  panelBody.scrollTop = 0;
  panel.hidden = false; scrim.hidden = false;
  requestAnimationFrame(() => { panel.classList.add('is-on'); scrim.classList.add('is-on'); });
  panelOpen = true;
  document.title = `${title} · ${owner.name}`;
  $('panel-close').focus({ preventScroll: true });
}

function hidePanel() {
  if (!panelOpen) return;
  panelOpen = false;
  panel.classList.remove('is-on'); scrim.classList.remove('is-on');
  const done = () => { if (!panelOpen) { panel.hidden = true; scrim.hidden = true; } };
  reduceMotion || osReduced ? done() : setTimeout(done, 380);
  document.title = baseTitle;
  focusedItemEl(catsEl, state)?.focus({ preventScroll: true });
}

function openRoutedPanel() {
  const item = currentItem();
  state = { ...state, open: true };
  history.pushState({ panel: true }, '', toHash(state, cats));
  pushedPanel = true;
  showPanel(panelHTML(item, owner), item.label);
  render({ focus: false });
}

function openThemePanel() {
  history.pushState({ panel: true }, '', location.hash);
  pushedPanel = true;
  showPanel(themeHTML(THEMES, themeId), 'Theme colour');
}

function closePanel() {
  if (!panelOpen) return;
  if (closing) return;            // already on its way out (double Esc, key repeat)
  if (pushedPanel && history.state?.panel) {
    closing = true;
    pushedPanel = false;
    history.back();               // popstate does the rest
  } else {
    state = { ...state, open: false };
    history.replaceState(null, '', toHash(state, cats));
    hidePanel();
  }
}

// Back/forward and pasted links.
function syncFromUrl() {
  closing = false;
  let next = parseHash(location.hash, cats);
  // a closed-state hash is just "#cat": stay on the item that was open
  if (!next.open && next.cat === state.cat && !location.hash.includes('/')) next = { ...next, item: state.item };
  pushedPanel = !!history.state?.panel && next.open;
  state = next;
  if (next.open) {
    const item = currentItem();
    showPanel(panelHTML(item, owner), item.label);
    render({ focus: false });
  } else {
    hidePanel();
    render();
  }
}
window.addEventListener('popstate', syncFromUrl);
window.addEventListener('hashchange', () => {
  // only for hashes typed/clicked that popstate didn't already handle
  const s = parseHash(location.hash, cats);
  if (s.cat !== state.cat || s.item !== state.item || s.open !== panelOpen) syncFromUrl();
  const canonical = toHash(state, cats);
  if (location.hash !== canonical) history.replaceState(history.state, '', canonical);
});

// ── Activate an item ──────────────────────────────────
function activate() {
  const item = currentItem();
  if (item.kind === 'panel') return openRoutedPanel();
  if (item.kind === 'link') {
    if (/^https?:/i.test(item.href)) window.open(item.href, '_blank', 'noopener');
    else location.href = item.href;
    return;
  }
  if (item.kind === 'setting') {
    if (item.action === 'theme') return openThemePanel();
    if (item.action === 'motion') {
      reduceMotion = !reduceMotion;
      store.set('xmb.reduceMotion', reduceMotion ? '1' : '0');
      applyMotion();
      showToast(reduceMotion ? 'Reduce motion is on. The waves will hold still.' : 'Reduce motion is off.',
        { icon: ICONS.motion, ms: 2600 });
      return;
    }
    if (item.action === 'retro') {
      retro = !retro;
      store.set('xmb.retro', retro ? '1' : '0');
      applyRetro();
      return;
    }
    if (item.action === 'hint') return showToast(controlsHint());
  }
}

panelBody.addEventListener('click', (e) => {
  const sw = e.target.closest('[data-theme]');
  if (!sw) return;
  themeId = sw.dataset.theme;
  store.set('xmb.theme', themeId);
  applyTheme();
  panelBody.querySelectorAll('[data-theme]').forEach((b) => b.setAttribute('aria-pressed', String(b === sw)));
});
$('panel-close').addEventListener('click', closePanel);
scrim.addEventListener('click', closePanel);

// ── Keyboard ──────────────────────────────────────────
const DIRS = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' };
document.addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (panelOpen) {
    if (e.repeat && (e.key === 'Escape' || e.key === 'Backspace')) { e.preventDefault(); return; }
    if (e.key === 'Escape' || (e.key === 'Backspace' && !/INPUT|TEXTAREA/.test(e.target.tagName))) {
      e.preventDefault(); closePanel();
    } else if (e.key === 'Tab') {
      trapFocus(e);
    }
    return;
  }
  if (DIRS[e.key]) { e.preventDefault(); setState(move(state, cats, DIRS[e.key])); return; }
  if (e.key === 'Enter' || e.key === ' ') {
    if (e.target.closest?.('.corner, .badge')) return;   // let real links work
    e.preventDefault(); activate();
  }
});

function trapFocus(e) {
  const f = [...panel.querySelectorAll('a[href], button, object, [tabindex]:not([tabindex="-1"])')]
    .filter((el) => !el.hidden && el.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

// ── Mouse ─────────────────────────────────────────────
catsEl.addEventListener('click', (e) => {
  if (performance.now() - swipedAt < 350) return;   // the click that ends a swipe
  const item = e.target.closest('.item');
  if (item) {
    const ci = +item.dataset.cat, ii = +item.dataset.item;
    if (ci !== state.cat) return;
    setState({ cat: ci, item: ii, open: false });
    activate();
    return;
  }
  const cat = e.target.closest('.cat-btn');
  if (cat) setState({ cat: +cat.dataset.cat, item: 0, open: false });
});

let wheelAcc = 0, wheelLock = 0;
$('xmb').addEventListener('wheel', (e) => {
  if (panelOpen) return;
  e.preventDefault();
  const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
  wheelAcc += horizontal ? e.deltaX : e.deltaY;
  const now = performance.now();
  if (Math.abs(wheelAcc) < 40 || now < wheelLock) return;
  const dir = horizontal ? (wheelAcc > 0 ? 'right' : 'left') : (wheelAcc > 0 ? 'down' : 'up');
  wheelAcc = 0; wheelLock = now + 140;
  setState(move(state, cats, dir));
}, { passive: false });

// ── Touch (swipes on the menu only) ───────────────────
let touch = null, swipedAt = -1e9;
$('xmb').addEventListener('pointerdown', (e) => {
  if (e.pointerType !== 'mouse') touch = { x: e.clientX, y: e.clientY };
});
$('xmb').addEventListener('pointerup', (e) => {
  if (!touch || panelOpen) { touch = null; return; }
  const dx = e.clientX - touch.x, dy = e.clientY - touch.y;
  touch = null;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 36) return;   // a tap: let click handle it
  const dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'right' : 'left') : (dy < 0 ? 'down' : 'up');
  swipedAt = performance.now();
  setState(move(state, cats, dir));
});
// keep a swipe from also firing a click
$('xmb').addEventListener('pointercancel', () => { touch = null; });

window.addEventListener('resize', () => layoutMenu(catsEl, state));

// ── Boot ──────────────────────────────────────────────
document.documentElement.classList.add('booting');   // no slide on first layout
requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.remove('booting')));
history.replaceState(state.open ? { panel: false } : null, '', toHash(state, cats));
if (state.open) {
  const item = currentItem();
  showPanel(panelHTML(item, owner), item.label);
  render({ focus: false });
} else {
  render();
}
playIntro({ wave, owner }).then(() => {
  focusedItemEl(catsEl, state)?.focus({ preventScroll: true });
  maybeShowFirstVisitHint();
});
