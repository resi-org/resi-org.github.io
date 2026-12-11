// Links that leave the site open in a new tab (Rachel, 2026-09-20). Spread
// the result onto an <a>: `{...external(href)}`.
//
// Only http(s) qualifies. `mailto:` deliberately does not — it hands off to a
// mail client, and a new tab for it leaves an empty window behind. Internal
// paths ("/research", "#areas") never do.
//
// `noopener` is the part that matters: without it the page opened this way
// can reach back at `window.opener`. `noreferrer` goes with it by convention.
// A content record stores every link as a full URL. When that URL is a page of
// this site (a RESI blog post), use its path instead: the link then stays in
// the same tab, and Home can link to the page itself.
export function ownPagePath(href?: string) {
  const match = href?.match(/^https:\/\/resi\.org(\/.*)$/i);
  return match ? match[1] : undefined;
}
export function external(href?: string) {
  return href && /^https?:\/\//i.test(href)
    ? { target: '_blank' as const, rel: 'noopener noreferrer' }
    : {};
}
