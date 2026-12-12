import assert from 'node:assert/strict';
import test from 'node:test';
import { linkEventNames } from '../src/lib/event-name-links.ts';

const people = [
  { id: 'chloe-bakalar', data: { name: 'Chloé Bakalar' } },
  { id: 'anat-perry', data: { name: 'Anat Perry' } },
];

test('Events resolves repeated names, including a team name in an existing link, without changing attributes or paper links', () => {
  const html = '<h3 id="talk">A conversation with Chloé Bakalar</h3>' +
    '<strong><a target="_blank" rel="noopener" href="https://example.org/">Chloé Bakalar</a></strong>' +
    '<p aria-label="Chloé Bakalar">Chloé Bakalar and Unlisted Person</p>' +
    '<a href="/research/">A paper by Chloé Bakalar</a>';
  const linked = linkEventNames(html, people);
  assert.equal(linked.match(/href="\/people\/#chloe-bakalar"/g)?.length, 3);
  assert.ok(linked.includes('aria-label="Chloé Bakalar"'));
  assert.ok(linked.includes(' and Unlisted Person</p>'));
  assert.ok(linked.includes('<a href="/research/">A paper by Chloé Bakalar</a>'));
  assert.doesNotMatch(linked, /example\.org|target=|rel=/);
  assert.equal(linkEventNames(linked, people), linked);
});

test('Events uses approved external sites and limits shortened names to the right person and context', () => {
  const html = '<article id="anat-perry-2026-10-21"><p>Anat Perry and Perry</p></article>' +
    '<p>Perry, Anat Perryson, Andrew W. Lo, Mike Winer</p>';
  const linked = linkEventNames(html, people);
  assert.equal(linked.match(/href="\/people\/#anat-perry"/g)?.length, 2);
  assert.ok(linked.includes('<p>Perry, Anat Perryson, '));
  assert.ok(linked.includes('href="https://alo.mit.edu/" target="_blank" rel="noopener noreferrer">Andrew W. Lo</a>'));
  assert.ok(linked.includes('>Mike Winer</a>'));
});

test('a new People entry overrides a personal site, including for aliases', () => {
  const linked = linkEventNames('<p>Michael Winer or Mike Winer</p>', [{ id: 'team-member', data: { name: 'Michael Winer' } }]);
  assert.equal(linked.match(/href="\/people\/#team-member"/g)?.length, 2);
  assert.doesNotMatch(linked, /target=|https:/);
});
