import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { quickPage, sharePage, projects, previewMeta, patchIndex } from '../tools/build.mjs';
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

const SITE = 'https://www.abdul-mughal.com';
const CARD = `${SITE}/assets/og.jpg`;

test('preview tags: simple description, full image and page addresses', () => {
  const m = previewMeta(content);
  assert.ok(m.includes('<meta property="og:description" content="Abdul’s personal portfolio">'));
  assert.ok(m.includes('<meta name="description" content="Abdul’s personal portfolio">'));
  assert.ok(m.includes(`<meta property="og:image" content="${CARD}">`));
  assert.ok(m.includes(`<meta property="og:url" content="${SITE}/">`));
  assert.ok(m.includes('<meta property="og:image:width" content="1200">'));
  assert.ok(m.includes('<meta name="twitter:card" content="summary_large_image">'));
});

test('patchIndex replaces only the marked block and gives the same result when run twice', () => {
  const html = '<head>\n  <!-- preview:start -->\n  OLD\n  <!-- preview:end -->\n  <link rel="icon">\n</head>';
  const once = patchIndex(html, content);
  assert.ok(!once.includes('OLD'));
  assert.ok(once.includes('og:image'));
  assert.ok(once.includes('<link rel="icon">'));
  assert.equal(patchIndex(once, content), once);
});

test('patchIndex refuses a page without the markers', () => {
  assert.throws(() => patchIndex('<head></head>', content), /preview:start/);
});

test('the real index.html carries the markers, so the build can update it', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /<!-- preview:start[^>]*-->[\s\S]*<!-- preview:end -->/);
});

test('share pages fall back to the preview card when a project has no screenshot', () => {
  const p = projects(content).find((x) => !x.image);
  const html = sharePage(content, p);
  assert.ok(html.includes(`<meta property="og:image" content="${CARD}">`));
  assert.ok(html.includes('<meta name="twitter:card" content="summary_large_image">'));
});

test('quick view uses the same description and card', () => {
  const html = quickPage(content);
  assert.ok(html.includes(`<meta property="og:image" content="${CARD}">`));
  assert.ok(html.includes('<meta property="og:description" content="Abdul’s personal portfolio">'));
});
