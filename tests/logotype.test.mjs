import { test } from 'node:test';
import assert from 'node:assert/strict';
import { logotypeSVG } from '../js/logotype.js';

test('draws the owner name as one svg with a path per letter', () => {
  const svg = logotypeSVG('Abdul Hadi Mughal');
  assert.match(svg, /^<svg /);
  assert.equal((svg.match(/<path /g) || []).length, 15);   // 17 chars minus 2 spaces
  assert.match(svg, /aria-label="Abdul Hadi Mughal"/);
});

test('returns null when a letter has no glyph, so the caller can fall back to text', () => {
  assert.equal(logotypeSVG('Zoë'), null);
});

test('width grows with the text', () => {
  const w = (s) => +logotypeSVG(s).match(/viewBox="0 0 ([\d.]+)/)[1];
  assert.ok(w('ABDUL') < w('ABDUL HADI'));
});
