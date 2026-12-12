import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseHash, toHash } from '../js/router.js';
import { content } from '../js/content.js';

const cats = content.categories;
const gamesIdx = cats.findIndex(c => c.id === 'games');
const DEFAULT = { cat: gamesIdx, item: 0, open: false };

test('#games/carescout opens the CareScout panel', () => {
  const s = parseHash('#games/carescout', cats);
  assert.equal(cats[s.cat].id, 'games');
  assert.equal(cats[s.cat].items[s.item].id, 'carescout');
  assert.equal(s.open, true);
});

test('#games focuses the category without opening a panel', () => {
  assert.deepEqual(parseHash('#games', cats), DEFAULT);
});

test('garbage hashes fall back to the default focus', () => {
  for (const h of ['#nope/zzz', '', '#', '#games/zzz', '#%E0%A4%A', '#/', '#profile/about/extra']) {
    const s = parseHash(h, cats);
    if (h === '#profile/about/extra') {
      // extra segments are ignored, the valid prefix still works
      assert.equal(cats[s.cat].id, 'profile');
      continue;
    }
    if (h === '#games/zzz') { assert.deepEqual(s, DEFAULT); continue; }
    assert.deepEqual(s, DEFAULT, h);
  }
});

test('toHash: open panel gives cat/item, closed gives cat only', () => {
  assert.equal(toHash({ cat: gamesIdx, item: 0, open: false }, cats), '#games');
  const id = cats[gamesIdx].items[0].id;
  assert.equal(toHash({ cat: gamesIdx, item: 0, open: true }, cats), `#games/${id}`);
});

test('round trip for every panel item', () => {
  for (const c of cats) {
    for (const it of c.items) {
      if (it.kind !== 'panel') continue;
      const h = `#${c.id}/${it.id}`;
      assert.equal(toHash(parseHash(h, cats), cats), h);
    }
  }
});

test('non-panel items (links/settings) never open from a hash', () => {
  const net = cats.find(c => c.id === 'network');
  const link = net.items.find(i => i.kind === 'link');
  const s = parseHash(`#network/${link.id}`, cats);
  assert.equal(s.open, false);
  assert.equal(cats[s.cat].items[s.item].id, link.id);
});
