// Original line icons (not console/vendor glyphs). 48×48 viewBox, stroke = currentColor.
const s = (d) => `<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="url(#xmb-gloss)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

// solid, glossy shapes for the category row
const f = (d) => `<svg viewBox="0 0 48 48" aria-hidden="true" fill="url(#xmb-gloss)">${d}</svg>`;

export const ICONS = {
  settings: '<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="url(#xmb-gloss)">' + [0,45,90,135,180,225,270,315].map((a) => `<rect x="20.5" y="3" width="7" height="9" rx="1.5" transform="rotate(${a} 24 24)"/>`).join('') + '</g><circle cx="24" cy="24" r="11.5" fill="none" stroke="url(#xmb-gloss)" stroke-width="8"/></svg>',
  user: f('<path fill-rule="evenodd" d="M24 5a9 9 0 1 1 0 18a9 9 0 1 1 0-18zM6 43c1.2-10 8.2-15.5 18-15.5S40.8 33 42 43z"/>'),
  games: f('<path fill-rule="evenodd" d="M15.5 12.5h17c6.4 0 10 3.6 11.5 9.6l2.4 9.8c1.1 4.5-1.6 8.1-5.4 8.1-2.6 0-4.3-1.4-5.8-3.6l-2.4-3.4H14.8l-2.4 3.4c-1.5 2.2-3.2 3.6-5.8 3.6-3.8 0-6.5-3.6-5.4-8.1l2.4-9.8c1.5-6 5.1-9.6 11.9-9.6zM12.6 18.6v3.3H9.3v3.4h3.3v3.3H16v-3.3h3.3v-3.4H16v-3.3zM34 17.6a2 2 0 1 0 0 4a2 2 0 1 0 0-4zM30 21.6a2 2 0 1 0 0 4a2 2 0 1 0 0-4zM38 21.6a2 2 0 1 0 0 4a2 2 0 1 0 0-4zM34 25.6a2 2 0 1 0 0 4a2 2 0 1 0 0-4z"/>'),
  trophy: f('<path d="M14 6h20v11a10 10 0 0 1-20 0zM21.5 26.5h5v8h-5zM14.5 36h19l1.5 6H13z"/><path fill="none" stroke="url(#xmb-gloss)" stroke-width="3" d="M14.5 10H8.5c0 6.5 2.8 10 7 11M33.5 10h6c0 6.5-2.8 10-7 11"/>'),
  briefcase: f('<path fill-rule="evenodd" d="M16.5 16v-3.5a4 4 0 0 1 4-4h7a4 4 0 0 1 4 4V16H43a2 2 0 0 1 2 2v20a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V18a2 2 0 0 1 2-2zM20 16h8v-3.5h-8zM3 26.5h42v2.4H3z"/>'),
  network: f('<path fill-rule="evenodd" d="M24 5a19 19 0 1 1 0 38a19 19 0 1 1 0-38zM24 8.5c-2.6 2.7-4.4 7.3-4.9 13.6h9.8c-.5-6.3-2.3-10.9-4.9-13.6zM8.6 22.1h7.4c.3-5 1.5-9.4 3.4-12.7A15.6 15.6 0 0 0 8.6 22.1zM32 22.1h7.4A15.6 15.6 0 0 0 28.6 9.4c1.9 3.3 3.1 7.7 3.4 12.7zM8.6 25.9a15.6 15.6 0 0 0 10.8 12.7c-1.9-3.3-3.1-7.7-3.4-12.7zM19.1 25.9c.5 6.3 2.3 10.9 4.9 13.6 2.6-2.7 4.4-7.3 4.9-13.6zM32 25.9c-.3 5-1.5 9.4-3.4 12.7a15.6 15.6 0 0 0 10.8-12.7z"/>'),

  // item icons
  panel: s('<rect x="9" y="9" width="30" height="30" rx="4"/><path d="M15 18h18M15 24h18M15 30h11"/>'),
  project: s('<rect x="7" y="11" width="34" height="26" rx="3"/><path d="M7 18h34M12 14.5h.01M16 14.5h.01"/><path d="M18 26l-4 3 4 3M30 26l4 3-4 3M26 24l-4 10"/>'),
  about: s('<rect x="7" y="10" width="34" height="28" rx="3"/><circle cx="18" cy="22" r="4.5"/><path d="M11 33c1-3.6 3.6-5.5 7-5.5s6 1.9 7 5.5M29 20h7M29 26h7"/>'),
  resume: s('<path d="M13 6h15l8 8v28H13z"/><path d="M28 6v8h8M18 22h13M18 28h13M18 34h8"/>'),
  quick: s('<path d="M26 5L11 27h12l-2 16 16-23H25z"/>'),
  link: s('<path d="M20 28l8-8M17 22l-4 4a6 6 0 0 0 9 9l4-4M31 26l4-4a6 6 0 0 0-9-9l-4 4"/>'),
  // GitHub mark (Primer Octicons, MIT). Filled, since the outline version reads poorly at this size.
  github: '<svg viewBox="-1.5 -1.5 19 19" aria-hidden="true" fill="url(#xmb-gloss)"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>',
  linkedin: s('<rect x="7" y="7" width="34" height="34" rx="4"/><path d="M15 21v12M15 15v.01M22 33V21M22 26c0-3 2-5 4.5-5S31 23 31 26v7"/>'),
  email: s('<rect x="6" y="11" width="36" height="26" rx="3"/><path d="M7 13l17 13 17-13"/>'),
  theme: s('<path d="M24 6a18 18 0 1 0 0 36c2 0 3-1.5 3-3 0-2-1.5-2.5-1.5-4.5S27 31 29 31h4a9 9 0 0 0 9-9C42 13 34 6 24 6z"/><circle cx="15" cy="22" r="2.2"/><circle cx="20" cy="14" r="2.2"/><circle cx="29" cy="14" r="2.2"/>'),
  retro: s('<rect x="5" y="13" width="38" height="27" rx="4"/><path d="M17 5l7 8 7-8"/><rect x="10" y="18" width="21" height="17" rx="2"/><path d="M37 20v.01M37 26v.01"/>'),
  motion: s('<path d="M4 24c4-8 8-8 12 0s8 8 12 0 8-8 12 0"/><path d="M4 33c4-5 8-5 12 0"/>'),
  hint: s('<rect x="16" y="6" width="16" height="14" rx="2"/><rect x="4" y="24" width="12" height="12" rx="2"/><rect x="18" y="24" width="12" height="12" rx="2"/><rect x="32" y="24" width="12" height="12" rx="2"/>'),
  skills: s('<path d="M15 14L5 24l10 10M33 14l10 10-10 10M27 9l-6 30"/>'),
  job: s('<rect x="6" y="15" width="36" height="25" rx="3"/><path d="M17 15v-4a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4M6 25h36"/>'),
  trophyItem: s('<path d="M15 8h18v10a9 9 0 0 1-18 0z"/><path d="M24 27v7M17 40h14M19 34h10l1 6H18z"/>'),
};

export function itemIcon(item) {
  if (ICONS[item.id]) return ICONS[item.id];
  if (item.type === 'project') return ICONS.project;
  if (item.type === 'trophy') return ICONS.trophyItem;
  if (item.type === 'job') return ICONS.job;
  if (item.kind === 'link') return ICONS.link;
  return ICONS.panel;
}
