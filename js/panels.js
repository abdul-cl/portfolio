// Panel HTML builders. Pure string functions (no DOM), so the static
// page generator can reuse them. Missing optional fields render nothing.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const has = (v) => Array.isArray(v) ? v.length > 0 : !!(v && String(v).trim());
const ext = (href) => /^https?:/i.test(href) ? ' target="_blank" rel="noopener"' : '';

const section = (title, body) => body ? `<h2>${esc(title)}</h2>${body}` : '';
const para = (v) => has(v) ? `<p>${esc(v)}</p>` : '';
const list = (arr) => has(arr) ? `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '';

export function projectHTML(p) {
  const buttons = [
    has(p.demo) ? `<a class="btn" href="${esc(p.demo)}"${ext(p.demo)}>Open live demo</a>` : '',
    has(p.source) ? `<a class="btn ghost" href="${esc(p.source)}"${ext(p.source)}>View source</a>` : '',
  ].join('');
  return `
    <h1 id="panel-title">${esc(p.label)}</h1>
    ${has(p.pitch) ? `<p class="lede">${esc(p.pitch)}</p>` : ''}
    ${has(p.image) ? `<img class="cover" src="${esc(p.image)}" alt="Screenshot of ${esc(p.label)}" loading="lazy">` : ''}
    ${buttons ? `<div class="actions">${buttons}</div>` : ''}
    ${section('The problem', para(p.problem))}
    ${section('What I built', para(p.built))}
    ${section('My role', para(p.role))}
    ${section('Stack', has(p.stack) ? `<ul class="chips">${p.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>` : '')}
    ${section('Decisions and tradeoffs', list(p.decisions))}
    ${section('Results', list(p.results))}
  `;
}

export function aboutHTML(item, owner) {
  const facts = [
    ...(item.facts || []),
    ...(has(owner.location) ? [['Location', owner.location]] : []),
  ];
  const btns = [
    has(owner.email) ? `<a class="btn" href="mailto:${esc(owner.email)}">Email me</a>` : '',
    has(owner.resume) ? `<a class="btn ghost" href="${esc(owner.resume)}" download>Download resume</a>` : '',
  ].join('');
  const actions = btns ? `<div class="actions">${btns}</div>` : '';
  return `
    ${has(owner.photo) ? `<img class="about-photo" src="${esc(owner.photo)}" alt="Photo of ${esc(owner.name)}" width="120" height="120">` : ''}
    <h1 id="panel-title">${esc(owner.name)}</h1>
    <p class="lede">${esc(owner.role)}${has(owner.tagline) ? `. ${esc(owner.tagline)}` : ''}</p>
    ${(item.paragraphs || []).map((t) => `<p>${esc(t)}</p>`).join('')}
    ${facts.length ? `<dl class="facts">${facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` : ''}
    ${actions}
  `;
}

export function resumeHTML(owner) {
  if (!has(owner.resume)) {
    return `<h1 id="panel-title">Resume</h1><p>No resume uploaded yet.</p>`;
  }
  return `
    <h1 id="panel-title">Resume</h1>
    <div class="actions">
      <a class="btn" href="${esc(owner.resume)}" download>Download PDF</a>
      <a class="btn ghost" href="${esc(owner.resume)}" target="_blank" rel="noopener">Open in new tab</a>
    </div>
    <object class="resume-frame" data="${esc(owner.resume)}" type="application/pdf" aria-label="Resume preview">
      <p>Your browser can't preview PDFs here. Use the download button above.</p>
    </object>
  `;
}

export function jobHTML(j) {
  return `
    <h1 id="panel-title">${esc(j.company)}</h1>
    <p class="lede">${esc(j.title)}</p>
    <p class="meta">${esc([j.dates, j.location].filter(has).join(' · '))}</p>
    ${section('What I did', list(j.bullets))}
    ${section('Tools', has(j.stack) ? `<ul class="chips">${j.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>` : '')}
  `;
}

export function skillsHTML(s) {
  return `
    <h1 id="panel-title">Skills</h1>
    ${(s.groups || []).filter(([, items]) => has(items)).map(([label, items]) =>
      section(label, `<ul class="chips">${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`)).join('')}
  `;
}

export function trophyHTML(t) {
  return `
    <h1 id="panel-title"><span class="tier tier-${esc(t.tier || 'bronze')}" aria-hidden="true"></span>${esc(t.label)}</h1>
    ${has(t.sub) ? `<p class="lede">${esc(t.sub)}</p>` : ''}
    ${para(t.text)}
    ${has(t.link) ? `<div class="actions"><a class="btn ghost" href="${esc(t.link)}"${ext(t.link)}>See proof</a></div>` : ''}
  `;
}

export function themeHTML(themes, current) {
  return `
    <h1 id="panel-title">Theme colour</h1>
    <p>Pick the background colour. It's saved for your next visit.</p>
    <div class="swatches">
      ${themes.map((t) => `
        <button class="swatch" type="button" data-theme="${esc(t.id)}" aria-pressed="${t.id === current}">
          <span style="background:linear-gradient(135deg, ${t.a}, ${t.b})"></span>${esc(t.label)}
        </button>`).join('')}
    </div>
  `;
}

export function panelHTML(item, owner) {
  switch (item.type) {
    case 'project': return projectHTML(item);
    case 'about': return aboutHTML(item, owner);
    case 'resume': return resumeHTML(owner);
    case 'trophy': return trophyHTML(item);
    case 'job': return jobHTML(item);
    case 'skills': return skillsHTML(item);
    default: return `<h1 id="panel-title">${esc(item.label)}</h1>${para(item.text)}`;
  }
}
