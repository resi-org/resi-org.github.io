// RESI blog posts. The blog index (/blog/), the RSS feed (/blog/rss.xml) and
// each post's own page metadata read from this list.
//
// To add a post: add its record here and create its page at
// src/pages/blog/<slug>.astro. tests/blog.test.mjs checks that the two agree.
export interface BlogAuthor {
  name: string;
  url?: string;
}
export interface BlogPost {
  slug: string;
  title: string;
  // Publication day, YYYY-MM-DD.
  date: string;
  // Page description and link previews.
  description: string;
  // Shown on the blog index and in the feed.
  summary: string;
  // Author line as it should read on the blog index.
  byline: string;
  authors: BlogAuthor[];
  shareImage?: { src: string; width: number; height: number; alt: string };
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'covert-communication-defense',
    title: 'Cryptographic defenses against covert AI communication',
    date: '2026-12-11',
    description:
      'RESI’s first blog post: monitoring cannot detect covert communication between AI agents, but cryptographic certificates and a connector program can eliminate one such channel.',
    summary:
      'Three results on covert communication between AI agents. Monitoring alone cannot detect it, but routing messages through a connector that checks cryptographic certificates prevents providers from adding hidden channels. Collusion trained into the models themselves remains open.',
    byline:
      'Miranda Christ, Shafi Goldwasser, Adam Tauman Kalai, Yael Tauman Kalai, Vinod Vaikuntanathan, Or Zamir (RESI), and Elette Boyle (NTT)',
    authors: [
      { name: 'Miranda Christ', url: 'https://mirandachrist.github.io/' },
      { name: 'Shafi Goldwasser', url: 'https://en.wikipedia.org/wiki/Shafi_Goldwasser' },
      { name: 'Adam Tauman Kalai', url: 'https://kal.ai/adam' },
      { name: 'Yael Tauman Kalai', url: 'https://kal.ai/yael' },
      { name: 'Vinod Vaikuntanathan', url: 'https://people.csail.mit.edu/vinodv/' },
      { name: 'Or Zamir', url: 'https://zamir.prof/' },
      { name: 'Elette Boyle', url: 'https://cs.runi.ac.il/~elette/' },
    ],
    shareImage: {
      src: '/blog/covert-communication-defense-share.png',
      width: 1600,
      height: 838,
      alt: 'Agent A sends a reply and a certificate to the connector. The connector verifies the proof, discards it, and forwards only the reply to Agent B.',
    },
  },
];

// Newest first; the slug breaks ties so the order never depends on file order.
export const sortedBlogPosts = () =>
  [...blogPosts].sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

export function blogPost(slug: string): BlogPost {
  const post = blogPosts.find((entry) => entry.slug === slug);
  if (!post) throw new Error(`No blog post record for "${slug}" in src/data/blog.ts`);
  return post;
}

export const blogPostPath = (post: BlogPost) => `/blog/${post.slug}/`;

export const blogFeedPath = '/blog/rss.xml';
export const blogSubscribePath = '/blog/rss/';
export const blogTitle = 'RESI Blog';
export const blogHeading = 'Research updates by RESI researchers and collaborators';
export const blogDescription =
  'Posts by RESI researchers and collaborators on the scientific foundations of safe by design AI.';

// A date-only post is stamped at midday UTC, so feed readers across US time
// zones show the same calendar day.
export const blogPostDate = (post: BlogPost) => new Date(`${post.date}T12:00:00Z`);
