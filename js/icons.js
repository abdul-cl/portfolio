// Original line icons (not console/vendor glyphs). 48×48 viewBox, stroke = currentColor.
const s = (d) => `<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

export const ICONS = {
  settings: s('<circle cx="24" cy="24" r="6"/><path d="M24 6v6M24 36v6M6 24h6M36 24h6M11.3 11.3l4.2 4.2M32.5 32.5l4.2 4.2M11.3 36.7l4.2-4.2M32.5 15.5l4.2-4.2"/>'),
  user: s('<circle cx="24" cy="17" r="8"/><path d="M9 41c1.5-8 7.6-12 15-12s13.5 4 15 12"/>'),
  games: s('<path d="M14 16h20c5 0 8.5 4 9.5 10.5l1 6.5c.6 3.8-3.6 6.2-6.4 3.6L33 32H15l-5.1 4.6c-2.8 2.6-7-.2-6.4-3.6l1-6.5C5.5 20 9 16 14 16z"/><path d="M14 22v6M11 25h6"/><circle cx="32" cy="23" r="1.4" fill="currentColor"/><circle cx="36" cy="27" r="1.4" fill="currentColor"/>'),
  trophy: s('<path d="M15 8h18v10a9 9 0 0 1-18 0z"/><path d="M15 12H8c0 6 3 9 7.5 9.5M33 12h7c0 6-3 9-7.5 9.5"/><path d="M24 27v7M17 40h14M19 34h10l1 6H18z"/>'),
  briefcase: s('<rect x="6" y="15" width="36" height="25" rx="3"/><path d="M17 15v-4a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4M6 25h36M21 25v4h6v-4"/>'),
  network: s('<circle cx="24" cy="24" r="17"/><path d="M7 24h34M24 7c5 5 7 11 7 17s-2 12-7 17c-5-5-7-11-7-17s2-12 7-17z"/>'),

  // item icons
  panel: s('<rect x="9" y="9" width="30" height="30" rx="4"/><path d="M15 18h18M15 24h18M15 30h11"/>'),
  project: s('<rect x="7" y="11" width="34" height="26" rx="3"/><path d="M7 18h34M12 14.5h.01M16 14.5h.01"/><path d="M18 26l-4 3 4 3M30 26l4 3-4 3M26 24l-4 10"/>'),
  about: s('<rect x="7" y="10" width="34" height="28" rx="3"/><circle cx="18" cy="22" r="4.5"/><path d="M11 33c1-3.6 3.6-5.5 7-5.5s6 1.9 7 5.5M29 20h7M29 26h7"/>'),
  resume: s('<path d="M13 6h15l8 8v28H13z"/><path d="M28 6v8h8M18 22h13M18 28h13M18 34h8"/>'),
  quick: s('<path d="M26 5L11 27h12l-2 16 16-23H25z"/>'),
  link: s('<path d="M20 28l8-8M17 22l-4 4a6 6 0 0 0 9 9l4-4M31 26l4-4a6 6 0 0 0-9-9l-4 4"/>'),
  // GitHub mark (Primer Octicons, MIT). Filled, since the outline version reads poorly at this size.
  github: '<svg viewBox="-1.5 -1.5 19 19" aria-hidden="true" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>',
  linkedin: s('<rect x="7" y="7" width="34" height="34" rx="4"/><path d="M15 21v12M15 15v.01M22 33V21M22 26c0-3 2-5 4.5-5S31 23 31 26v7"/>'),
  email: s('<rect x="6" y="11" width="36" height="26" rx="3"/><path d="M7 13l17 13 17-13"/>'),
  theme: s('<path d="M24 6a18 18 0 1 0 0 36c2 0 3-1.5 3-3 0-2-1.5-2.5-1.5-4.5S27 31 29 31h4a9 9 0 0 0 9-9C42 13 34 6 24 6z"/><circle cx="15" cy="22" r="2.2"/><circle cx="20" cy="14" r="2.2"/><circle cx="29" cy="14" r="2.2"/>'),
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
