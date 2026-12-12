import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createState, move, DEFAULT_CAT } from '../js/state.js';
import { content } from '../js/content.js';

const cats = content.categories;
const projectsIdx = cats.findIndex(c => c.id === 'projects');

test('default focus is Games, first item, closed', () => {
  assert.equal(DEFAULT_CAT, 'projects');
  assert.deepEqual(createState(cats), { cat: projectsIdx, item: 0, open: false });
});

test('up/down clamp at the edges of the item list', () => {
  let s = createState(cats);
  s = move(s, cats, 'up');
  assert.equal(s.item, 0);
  const last = cats[projectsIdx].items.length - 1;
  for (let i = 0; i < 20; i++) s = move(s, cats, 'down');
  assert.equal(s.item, last);
});

test('left/right clamp at the edges of the category row', () => {
  let s = createState(cats);
  for (let i = 0; i < 20; i++) s = move(s, cats, 'left');
  assert.equal(s.cat, 0);
  for (let i = 0; i < 20; i++) s = move(s, cats, 'right');
  assert.equal(s.cat, cats.length - 1);
});

test('changing category resets item to 0', () => {
  let s = createState(cats);
  s = move(s, cats, 'down');
  s = move(s, cats, 'right');
  assert.equal(s.item, 0);
});

test('move does nothing while a panel is open', () => {
  const s = { cat: projectsIdx, item: 0, open: true };
  assert.deepEqual(move(s, cats, 'right'), s);
});

test('every category has at least one item and unique ids', () => {
  const ids = new Set();
  for (const c of cats) {
    assert.ok(c.items.length > 0, c.id);
    for (const it of c.items) {
      const key = `${c.id}/${it.id}`;
      assert.ok(!ids.has(key), key);
      ids.add(key);
    }
  }
});
