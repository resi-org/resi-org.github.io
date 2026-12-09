import { readdir, stat, readFile } from 'node:fs/promises';
import { resolve, relative } from 'node:path';

const target = process.argv[2];
if (!target) throw new Error('Usage: npm run check:publication -- /absolute/publication-checkout');
const publication = resolve(target);
const dist = resolve('dist');
const retired = ['test/', 'site/', 'website-source/', 'docs/', 'archive/', 'previews/', 'workshop-integrated-program/', 'workshop-compact-program/'];
const independentPages = ['ask/index.html', 'dinner-rsvp/index.html', 'inaug/index.html', 'lunch/index.html', 'reading-group/index.html', 'seminar-zoom/index.html'];
// This direct-link draft is maintained separately and may be removed when retired.
const optionalIndependentPages = ['blog/drafts/collusion.html'];
async function files(directory) {
  const result = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) result.push(...await files(path));
    else result.push(path);
  }
  return result;
}
await stat(dist); // Build first; the reviewed build defines the current page inventory.
const generatedHtml = new Set((await files(dist)).filter(p => p.endsWith('.html')).map(p => relative(dist, p)));
const requiredHtml = new Set([...generatedHtml, ...independentPages]);
const allowedHtml = new Set([...requiredHtml, ...optionalIndependentPages]);
const problems = [];
const publishedFiles = await files(publication);
const present = new Set(publishedFiles.map(p => relative(publication, p)));
for (const path of publishedFiles) {
  const rel = relative(publication, path);
  if (retired.some(prefix => rel.startsWith(prefix))) problems.push(`Retired/source-only path: ${rel}`);
  else if (rel.endsWith('.html') && !allowedHtml.has(rel)) problems.push(`Page absent from reviewed build: ${rel}`);
  else if (generatedHtml.has(rel) && !(await readFile(path)).equals(await readFile(resolve(dist, rel)))) problems.push(`Page does not match reviewed build: ${rel}`);
}
for (const required of requiredHtml) if (!present.has(required)) problems.push(`Required current page missing: ${required}`);
if (problems.length) throw new Error(`Publication rejected:\n${problems.join('\n')}`);
console.log('Publication inventory passed: reviewed HTML and current independent endpoints only; retired/source-only directories absent.');
