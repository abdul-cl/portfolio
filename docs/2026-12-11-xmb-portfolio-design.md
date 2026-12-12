# Personal Portfolio — Console-Menu ("XMB-style") Design

## Intent and why
A personal portfolio site whose home screen is a lookalike of the PS3/PSP
cross-media-bar menu. The owner grew up loving games and wants the site to
feel like *them*, not like a generic, AI-template portfolio. They're applying
for **full-stack / generic SWE roles**, so the site must also work as a
recruiting tool: a recruiter who skims for seconds has to find name, role,
projects, resume and contact without fighting the gimmick.

The menu itself is a proof of front-end skill (smooth, keyboard-driven, fast);
the project write-ups carry the back-end/full-stack evidence.

## Goals
- Home screen reads instantly as "PS3/PSP menu": horizontal category row,
  vertical item list under the focused category, animated wave background,
  clock/top-right status area.
- Fully usable with **arrow keys** *and* **mouse/trackpad** *and* **touch**.
- On first load, a small toast notification (PS3-style, top-right) says
  something like "Use ← → ↑ ↓ to navigate · Enter to open · or just click".
  Auto-dismisses after ~5s; not shown again on later visits (localStorage).
- Every opened panel has its own shareable URL (hash routing,
  e.g. `/#games/carescout`). Loading that URL opens the menu with that panel
  already open. Back button closes panels / steps back.
- A plain **Quick View** (`/#quick` or a separate `quick.html`) — single
  scrolling page with everything a recruiter needs, no gimmick.
- Name + role always visible on screen (e.g. top-left "user" badge).
- Fast: no framework, no heavy assets; first paint well under 1s on a normal
  connection.

## Non-goals
- No CMS or backend. Content lives in one data file (`content.js`/JSON).
- No blog in v1 (can be added later as a category).
- No sound by default.

## Anti-goals (failure even if it "works")
- Recruiter can't find resume/contact within a few seconds.
- Looks like a generic template with a PS3 skin bolted on.
- Uses Sony's logos, trademarked icons, PS button glyphs, or the PS3 boot/
  menu sounds. It is *inspired by*, not a copy of, the PlayStation UI.
- Janky animations, or unusable on phones.

## Approaches considered
- **A. Menu is the entire site, panels only, no per-panel URLs.** Most
  immersive, but nothing is deep-linkable and previews/SEO only see home.
- **B. Menu home + normal themed pages behind it.** Easy linking/SEO, but the
  console feeling ends after the first click.
- **C. Menu is the shell; panels slide in over it, each with its own hash
  URL; plus a plain Quick View.** ← **Chosen by the owner.** Keeps the full
  feel and fixes A's deep-linking problem.

## Structure (menu categories → items)
Proposed by Claude; owner can rename/reorder.

| Category (icon) | Items |
|---|---|
| **Profile** | About Me · Resume (view + download PDF) · Quick View |
| **Games** (= projects) | CareScout · GridCast · (more) — each opens a "game info" panel |
| **Trophies** | Achievements, certifications, hackathons, awards |
| **Network** | GitHub · LinkedIn · Email · (others) — external links / mailto |
| **Settings** | Theme colour (wave background colour, like the PS3's monthly colours) · Reduce motion · Show controls hint again |

Default focus on load: **Games**, first project (projects are what matter most).

### Project ("game info") panel template
Same format for every project:
- Title, one-line pitch, cover image/screenshot
- Problem → what I built → my role
- Tech stack as tag chips
- Architecture sketch (image or simple diagram)
- Key decisions / tradeoffs, results with real numbers where possible
- Buttons: **Live demo**, **Source code**

### About panel
Short, specific bio (no "passionate developer" opener), photo/avatar, what
role they're looking for, location/availability, contact button.

## Interaction
- ← → moves between categories; ↑ ↓ moves between items; Enter/click opens;
  Esc/Backspace/browser-back closes.
- Mouse: click a category to focus it, click an item to open; mouse wheel
  scrolls items vertically. Hover highlights.
- Touch: swipe horizontally for categories, vertically for items, tap to open.
- Focused item enlarges and glows, others dim — the XMB feel.
- Panels slide in from the right over a dimmed menu.
- `prefers-reduced-motion` respected (wave static, transitions minimal).
- Accessibility: real buttons/links, visible focus, ARIA roles for the menu
  (menubar/menu), screen reader announces focused item.

## Visual
- Background: animated layered sine "ribbon" wave on a gradient, drawn on
  `<canvas>` (or WebGL if cheap). Colour driven by the Settings theme.
- Typography: clean sans similar in spirit to the console menu (e.g. a free
  Google font), white text with soft shadow.
- Icons: original simple SVG icons, not Sony's.
- Top-right: live clock/date, like the console.
- Mobile (< ~700px): category row stays horizontal along the top but scrolls;
  items list vertical; panels go full-screen.

## Tech (Claude's call)
- Plain HTML/CSS/JS, no framework, no build step required.
- All content in one `content.js` data file so the owner edits text in one
  place.
- Static hosting: GitHub Pages or Vercel (owner's choice later).
- Meta tags/Open Graph so shared links preview nicely; Quick View is real
  HTML content so search engines index it.

## Content
The owner will supply: name, role headline, bio, photo, resume PDF, project
details/links for CareScout and GridCast (and any others), achievements,
social links. Until then the builder uses clearly-marked placeholders.

## Calls made after review (Claude's calls, owner can override)
- **Hosting/paths:** all asset and link paths are relative, so the site works
  at a domain root *or* a GitHub Pages subpath. Host chosen later.
- **Quick View is `quick.html`** (real, indexable HTML), not a hash route. The
  home screen shows a small always-visible "Quick View / Resume" link
  (bottom-left) so a skimming recruiter finds it without the menu.
- **Link previews:** hash panels can't have their own previews. To fix that
  cheaply, each project also gets a tiny static share page
  (`p/carescout.html`) with its own title/description/OG image that
  redirects to `/#games/carescout`. Share those URLs on applications.
- **Placeholders:** v1 ships with clearly-marked placeholder text; panels hide
  any field that's missing (no image → no image block, no numbers → no
  results row), so the layout never shows empty boxes.
- **Touch:** swipes navigate only on the menu; inside an open panel, normal
  scrolling; a visible close (×) button on mobile.
- **Settings persistence:** theme colour and reduce-motion saved in
  localStorage; reduce-motion defaults to the OS `prefers-reduced-motion`.

## Left to the builder
- Exact wave rendering technique, easing curves, icon drawings.
- File layout, naming, code structure.
- Exact toast wording within the spirit above.
