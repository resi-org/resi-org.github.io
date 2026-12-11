import type { APIRoute } from 'astro';
import {
  blogDescription,
  blogFeedPath,
  blogPostDate,
  blogPostPath,
  blogTitle,
  sortedBlogPosts,
} from '../../data/blog';

// RSS 2.0 feed of blog posts: title, link, date, authors and summary. Posts
// are read on the site, where their figures work.
const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = ({ site }) => {
  const absolute = (path: string) => new URL(path, site).href;
  const posts = sortedBlogPosts();
  const items = posts.map((post) => {
    const link = absolute(blogPostPath(post));
    return [
      '    <item>',
      `      <title>${escape(post.title)}</title>`,
      `      <link>${link}</link>`,
      `      <guid isPermaLink="true">${link}</guid>`,
      `      <pubDate>${blogPostDate(post).toUTCString()}</pubDate>`,
      `      <dc:creator>${escape(post.authors.map(({ name }) => name).join(', '))}</dc:creator>`,
      `      <description>${escape(post.summary)}</description>`,
      '    </item>',
    ].join('\n');
  });
  // The newest post dates the feed, so a rebuild without a new post leaves it unchanged.
  const updated = posts.length ? `    <lastBuildDate>${blogPostDate(posts[0]).toUTCString()}</lastBuildDate>\n` : '';
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escape(blogTitle)}</title>
    <link>${absolute('/blog/')}</link>
    <description>${escape(blogDescription)}</description>
    <language>en-us</language>
${updated}    <atom:link href="${absolute(blogFeedPath)}" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
