import { test } from 'node:test';
import assert from 'node:assert/strict';
import { waveView } from '../js/wave.js';

test('desktop and tablet sizes are unchanged: no zoom', () => {
  for (const [w, h] of [[1280, 800], [1920, 1080], [768, 1024]]) {
    const v = waveView(w, h);
    assert.equal(v.W, w);
    assert.equal(v.dx, 0);
    assert.equal(v.A, Math.min(h, w * 0.9));
  }
});

test('phones are zoomed in: waves at least twice as big, centred on the screen', () => {
  for (const [w, h] of [[375, 812], [390, 844], [360, 740]]) {
    const v = waveView(w, h);
    const before = Math.min(h, w * 0.9);
    assert.ok(v.A >= 2 * before, `${w}x${h}: amplitude ${v.A} vs ${before}`);
    assert.ok(v.W > w);
    assert.equal(v.dx, (v.W - w) / 2);   // shows the middle slice of the wider drawing
  }
});
