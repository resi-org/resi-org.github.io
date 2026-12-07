import assert from 'node:assert/strict';
import test from 'node:test';
import config from '../astro.config.mjs';

test('seminar shortcut prefills only the optional seminar choice', () => {
  const destination = new URL(config.redirects['/seminar-signup']);
  assert.equal(destination.origin, 'https://docs.google.com');
  assert.equal(destination.pathname, '/forms/d/e/1FAIpQLScQF5-tTmDOiZJLnKHeYaF-w8CoRYQy36b5BBi5kACsXjoseQ/viewform');
  assert.deepEqual([...destination.searchParams.keys()].sort(), ['entry.951739097', 'usp']);
  assert.equal(destination.searchParams.get('entry.951739097'), 'Also send me RESI seminar announcements');
  assert.equal(destination.searchParams.get('usp'), 'pp_url');
});
