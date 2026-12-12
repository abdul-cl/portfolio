# XMB Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A static personal portfolio whose home screen is a console-menu (XMB-style) shell, with hash-routed panels, a plain Quick View page and per-project share pages.

**Architecture:** One `index.html` shell loads ES modules. Pure logic (content model, menu state, routing) lives in DOM-free modules tested with `node --test`. DOM modules (menu view, panels, wave, toast) consume them. A Node script generates `quick.html` and `p/<id>.html` from the same `content.js`, so content lives in one place.

**Tech Stack:** HTML, CSS, vanilla JS (ES modules), Canvas 2D, Node 20+ for tests and the generator (dev only).

**Spec:** `docs/2026-12-11-xmb-portfolio-design.md`

## Global Constraints
- No framework, no runtime dependencies; site runs by opening it on any static host.
- All paths relative (works at a domain root or a GitHub Pages subpath).
- No Sony logos, PS button glyphs or console sounds; original SVG icons only.
- Content only in `js/content.js`; missing optional fields are hidden, never rendered empty.
- First-visit toast: "Use ← → ↑ ↓ to move · Enter to open · or just click", auto-hides ~5s, localStorage key `xmb.hintSeen`.
- Settings in localStorage: `xmb.theme`, `xmb.reduceMotion` (default = OS `prefers-reduced-motion`).
- Default focus: Games category, first item.

## Review Focus
- Unknown/garbage hash (`#nope/zzz`) → menu loads at default focus, no error.
- Valid category hash with no item (`#games`) → focuses that category, no panel.
- Project with no image/links/metrics → panel shows no empty blocks.
- Narrow phone viewport (375px) → menu usable, panel full-screen with close ×.
- Keyboard focus while a panel is open → arrows don't move the menu behind it; Esc closes.

---

### Task 1: Content model + menu state + router (pure logic)

**Files:**
- Create: `js/content.js`, `js/state.js`, `js/router.js`
- Test: `tests/state.test.mjs`, `tests/router.test.mjs`

**Interfaces:**
- Produces: `content` = `{ owner:{name,role,tagline,location,email,resume,photo}, categories:[{id,label,icon,items:[{id,label,sub,kind:'panel'|'link'|'setting', href?, ...}]}] }`
- `createState(categories, {cat, item}?) -> {cat, item, open}`; `move(state, categories, dir:'left'|'right'|'up'|'down') -> state` (clamped, item resets to 0 on category change); `parseHash(hash, categories) -> {cat, item, open}` (falls back to default focus); `toHash(state, categories) -> string` (`#games/carescout` when open, `#games` otherwise).

- [ ] Tests: clamp at edges; left/right resets item; `parseHash('#games/carescout')` opens it; `parseHash('#nope/zzz')` → default (Games, 0, closed); `parseHash('#games')` → closed; round-trip `toHash(parseHash(h)) === h` for valid hashes.
- [ ] Run `node --test tests/` → FAIL, implement, → PASS.

### Task 2: Shell, menu view, wave, toast, clock, settings

**Files:** Create `index.html`, `css/xmb.css`, `js/app.js`, `js/menu.js`, `js/wave.js`, `js/toast.js`, `js/icons.js`

- [ ] Menu renders categories horizontally, items vertically under focused category; focused item scaled + glow.
- [ ] Input: arrows/Enter/Esc; click category/item; wheel = up/down; touch swipe on menu only.
- [ ] Wave on canvas, colour from theme; static when reduce-motion.
- [ ] Owner badge top-left; clock top-right; "Quick View / Resume" link bottom-left.
- [ ] Verify in browser: keyboard + click navigation, toast shows once.

### Task 3: Panels + routing wired

**Files:** Create `js/panels.js`; modify `js/app.js`

- [ ] Project panel template (pitch, problem/built/role, stack chips, decisions, results, demo/source buttons) hiding missing fields; About, Resume, Trophies panels; Settings items act in place.
- [ ] `hashchange` ↔ state; browser back closes panel; × close button; focus trapped in panel.
- [ ] Verify Review Focus hashes in browser at desktop and 375px.

### Task 4: Static pages generator

**Files:** Create `tools/build.mjs`; generates `quick.html`, `p/<projectId>.html`

- [ ] `node tools/build.mjs` writes Quick View (all content, plain HTML, shared CSS `css/quick.css`) and per-project share pages with title/description/OG tags + meta refresh to `../index.html#games/<id>`.
- [ ] Test: `tests/build.test.mjs` asserts generated quick.html contains owner name and every project label; each share page contains its `og:title` and redirect target.
