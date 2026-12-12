import { test } from 'node:test';
import assert from 'node:assert/strict';
import { aboutHTML, projectHTML } from '../js/panels.js';
import { quickPage } from '../tools/build.mjs';

test('about panel has no empty actions row without email or resume', () => {
  const html = aboutHTML({ paragraphs: ['hi'] }, { name: 'A', role: 'B', email: '', resume: '' });
  assert.ok(!html.includes('class="actions"'));
});

test('project panel with only a label renders no empty sections', () => {
  const html = projectHTML({ label: 'X' });
  for (const s of ['<h2>', 'class="actions"', 'class="chips"', '<img']) assert.ok(!html.includes(s), s);
});

test('quick view project with no problem/built/role has no empty <dl>', () => {
  const c = { owner: { name: 'A', role: 'B' }, categories: [{ id: 'projects', items: [{ id: 'x', label: 'X', type: 'project' }] }] };
  assert.ok(!quickPage(c).includes('<dl></dl>'));
});

test('about panel and quick view show the photo when one is set, and nothing when not', () => {
  const withPhoto = { name: 'A', role: 'B', photo: 'assets/me.jpg' };
  assert.ok(aboutHTML({}, withPhoto).includes('src="assets/me.jpg"'));
  assert.ok(!aboutHTML({}, { name: 'A', role: 'B', photo: '' }).includes('<img'));
  const c = { owner: withPhoto, categories: [] };
  assert.ok(quickPage(c).includes('src="assets/me.jpg"'));
});
