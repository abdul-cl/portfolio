import { test } from 'node:test';
import assert from 'node:assert/strict';
import { itemY, GEOMETRY } from '../js/menu.js';

const { compact, wide } = GEOMETRY;

test('phone layout: every item sits below the category row, in order', () => {
  for (let focus = 0; focus < 5; focus++) {
    let prev = -Infinity;
    for (let i = 0; i < 5; i++) {
      const y = itemY(i, focus, compact, true);
      assert.ok(y >= compact.below, `item ${i} with focus ${focus} is above the row (y=${y})`);
      assert.ok(y > prev, `item ${i} is out of order`);
      prev = y;
    }
  }
});

test('phone layout: the focused item gets extra room below it for its description', () => {
  const gapAfterFocus = itemY(2, 1, compact, true) - itemY(1, 1, compact, true);
  const normalGap = itemY(4, 1, compact, true) - itemY(3, 1, compact, true);
  assert.equal(gapAfterFocus, normalGap + compact.focusExtra);
});

test('wide layout keeps the console behaviour: earlier items move above the row', () => {
  assert.equal(itemY(2, 2, wide, false), wide.below);
  assert.ok(itemY(1, 2, wide, false) < 0);
  assert.ok(itemY(3, 2, wide, false) > wide.below);
});
