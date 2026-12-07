import assert from 'node:assert/strict';
import test from 'node:test';
import config from '../astro.config.mjs';

test('seminar shortcut opens the approved weekly-talks form without response data', () => {
  const destination = new URL(config.redirects['/seminar-signup']);
  assert.equal(destination.origin, 'https://docs.google.com');
  assert.equal(destination.pathname, '/forms/d/e/1FAIpQLSc6s3Vw8bT2lt6H1iCW8_XfXrQf3QJtVO0Du56JzmdT9VfJww/viewform');
  assert.equal(destination.search, '');
});
