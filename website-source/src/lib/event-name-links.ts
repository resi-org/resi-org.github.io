import { ELEMENT_NODE, TEXT_NODE, h, parse, renderSync, type Node } from 'ultrahtml';
import { eventHomepages, eventNameAliases, eventSurnames } from '../data/event-people.ts';
import { external } from './external.ts';

type Person = { id: string; data: { name: string } };

export function linkEventNames(html: string, people: Person[]) {
  const links = new Map(Object.entries(eventHomepages));
  for (const { id, data } of people) links.set(data.name, '/people/#' + id);
  for (const [alias, name] of Object.entries(eventNameAliases)) {
    const href = links.get(name);
    if (href && !links.has(alias)) links.set(alias, href);
  }

  const names = [...links.keys(), ...Object.values(eventSurnames).flatMap(Object.keys)]
    .sort((a, b) => b.length - a.length)
    .map(name => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const matchName = new RegExp('(?<![\\p{L}\\p{N}-])(?:' + names.join('|') + ')(?![\\p{L}\\p{N}-])', 'gu');

  // Touch text nodes, never IDs, labels, URLs or markup. A supplied name link
  // can be superseded by a RESI bio, while links to papers and events stay intact.
  const visit = (node: Node, article = '') => {
    if (node.type === TEXT_NODE) {
      node.value = node.value.replace(matchName, name => {
        const href = links.get(eventSurnames[article]?.[name] ?? name);
        return href ? renderSync(h('a', { href, ...external(href) }, name)) : name;
      });
      return;
    }
    if (node.type === ELEMENT_NODE) {
      if (node.name === 'a') {
        const [label] = node.children;
        if (node.children.length === 1 && label.type === TEXT_NODE) {
          const href = links.get(label.value.trim());
          if (href) {
            delete node.attributes.target;
            delete node.attributes.rel;
            Object.assign(node.attributes, { href }, external(href));
          }
        }
        return;
      }
      if (['button', 'summary', 'script', 'style', 'code', 'svg'].includes(node.name)) return;
      if (node.name === 'article') article = node.attributes.id;
    }
    if ('children' in node) node.children.forEach((child: Node) => visit(child, article));
  };
  const tree = parse(html);
  visit(tree);
  return renderSync(tree);
}
