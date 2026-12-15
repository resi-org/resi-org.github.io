import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeSeminarListing } from '../src/lib/seminar-listings.ts';

const street = '145 Broadway';
const campus = 'Kiva Seminar Room, MIT Stata Center, 32 Vassar Street';
const seminar = (location, searchLocation = location) => ({
  id: 'sample-seminar',
  html: `<h3>Sample seminar</h3><p class="location">${location}</p><p>Sample abstract.</p>`,
  text: `Sample seminar ${searchLocation} Sample abstract.`,
});

test('office street addresses, building names and office labels share the public seminar note', () => {
  const locations = ['RESI offices', 'RESI', 'RESI Offices, Akami Building',
    `RESI, <a href="https://maps.example/?q=145+Broadway">${street}</a><br>12th floor, Cambridge, MA`];
  for (const location of locations) {
    const input = seminar(location, `${street}, 12th floor, Cambridge, MA`);
    const result = normalizeSeminarListing(input);
    assert.match(result.html, /RESI offices<br \/>/);
    assert.ok(result.html.includes('<em class="access-note"><a href="mailto:rachel@resi.org">Contact us</a> with your full name as it appears on your government ID to register.</em>'));
    assert.equal(result.text, 'Sample seminar RESI offices Contact us with your full name as it appears on your government ID to register. Sample abstract.');
    for (const value of [result.html, result.text]) {
      assert.doesNotMatch(value, /145|12th floor|Akama?i|maps\.example|seminar-signup|mailing list/i);
      assert.match(value, /Sample abstract/);
    }
  }
});

test('seminars at other venues retain the authored listing and Search excerpt', () => {
  const record = seminar(campus);
  assert.equal(normalizeSeminarListing(record), record);
});

test('rejects a street address placed outside the seminar venue field', () => {
  assert.throws(
    () => normalizeSeminarListing(seminar(campus, street)),
    /sample-seminar: put the RESI office venue in its location paragraph/,
  );
});

test('removes pasted Zoom links from logistics and Search while retaining the venue and other links', () => {
  const record = seminar(`${campus}<br />Zoom link: <a href="https://mit.zoom.us/j/example">Join on Zoom</a>`);
  record.html += '<p>Online attendance: <a href="/seminar-zoom/">Zoom</a></p>';
  record.html += '<p>Zoom: https://resi.org/seminar-zoom/</p>';
  record.html += '<p><a href="/research/">Related research</a></p>';
  const normalized = normalizeSeminarListing(record);
  assert.equal(normalized.html, seminar(campus).html + '<p><a href="/research/">Related research</a></p>');
  assert.doesNotMatch(normalized.text, /zoom|Online attendance/i);
  assert.match(normalized.text, /MIT Stata Center/);
});

test('preserves the online venue label and omits a meeting URL that only appears in Search text', () => {
  const online = normalizeSeminarListing(seminar('<a href="https://zoomgov.com/j/example">Zoom link</a>'));
  assert.match(online.html, /<p class="location">Online<\/p>/);
  assert.doesNotMatch(online.text, /zoom/i);
  const searchOnly = normalizeSeminarListing(seminar(campus, 'https://mit.zoom.us/j/example'));
  assert.doesNotMatch(searchOnly.text, /zoom/i);
});
