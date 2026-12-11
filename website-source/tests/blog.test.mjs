import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import test from 'node:test';
import { blogPosts } from '../src/data/blog.ts';

// The blog index and feed list posts from src/data/blog.ts; each post is a page file.
test('every blog post record has a page, and every blog page has a record', () => {
  const pages = readdirSync(new URL('../src/pages/blog/', import.meta.url))
    .filter((name) => name.endsWith('.astro') && name !== 'index.astro')
    .map((name) => name.replace(/\.astro$/, ''))
    .sort();
  assert.deepEqual(blogPosts.map(({ slug }) => slug).sort(), pages);
});

test('blog post dates are real calendar days', () => {
  for (const { slug, date } of blogPosts) {
    assert.match(date, /^\d{4}-\d{2}-\d{2}$/, slug);
    assert.equal(new Date(`${date}T12:00:00Z`).toISOString().slice(0, 10), date, slug);
  }
});
