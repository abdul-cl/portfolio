import { test } from 'node:test';
import assert from 'node:assert/strict';
import { quickPage, sharePage, projects } from '../tools/build.mjs';
import { content } from '../js/content.js';

test('quick view has the owner, every project, resume and contact', () => {
  const html = quickPage(content);
  assert.match(html, /^<!DOCTYPE html>/);
  assert.ok(html.includes(content.owner.name));
  assert.ok(html.includes(content.owner.role));
  for (const p of projects(content)) assert.ok(html.includes(`>${p.label}<`), p.label);
  assert.ok(html.includes(`href="${content.owner.resume}"`));
  assert.ok(html.includes(`mailto:${content.owner.email}`));
  assert.ok(html.includes('href="index.html"'), 'links back to the menu');
});

test('quick view escapes content', () => {
  const evil = structuredClone(content);
  evil.owner.name = '<script>x</script>';
  assert.ok(!quickPage(evil).includes('<script>x'));
});

test('share page has its own preview tags and redirects into the menu', () => {
  for (const p of projects(content)) {
    const html = sharePage(content, p);
    assert.ok(html.includes(`<meta property="og:title" content="${p.label}`), p.id);
    assert.ok(html.includes(`url=../index.html#projects/${p.id}`), p.id);
    assert.ok(html.includes(`href="../index.html#projects/${p.id}"`), 'fallback link');
  }
});
