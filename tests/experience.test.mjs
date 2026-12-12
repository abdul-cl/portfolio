import { test } from 'node:test';
import assert from 'node:assert/strict';
import { panelHTML, esc } from '../js/panels.js';
import { quickPage } from '../tools/build.mjs';
import { content } from '../js/content.js';

const all = content.categories.flatMap((c) => c.items);
const jobs = all.filter((i) => i.type === 'job');

test('content has the three internships and a skills item', () => {
  assert.deepEqual(jobs.map((j) => j.company), ['TD Canada Trust', 'Shipfinex LLC', 'Tamam LLC']);
  assert.ok(all.some((i) => i.type === 'skills'));
});

test('job panel shows company, title, dates and every bullet', () => {
  for (const j of jobs) {
    const html = panelHTML(j, content.owner);
    for (const s of [j.company, j.title, j.dates, ...j.bullets]) assert.ok(html.includes(esc(s)), s);
  }
});

test('skills panel lists every skill', () => {
  const s = all.find((i) => i.type === 'skills');
  const html = panelHTML(s, content.owner);
  for (const [, items] of s.groups) for (const x of items) assert.ok(html.includes(x), x);
});

test('quick view includes experience, skills and education', () => {
  const html = quickPage(content);
  for (const j of jobs) assert.ok(html.includes(j.company), j.company);
  assert.ok(html.includes('Western University'));
  assert.ok(html.includes('PyTorch'));
});

test('no phone number is published', () => {
  assert.ok(!JSON.stringify(content).match(/\d{3}-\d{3}-\d{4}/));
});
