import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://resi.org',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  redirects: {
    '/seminar-signup': 'https://docs.google.com/forms/d/e/1FAIpQLScQF5-tTmDOiZJLnKHeYaF-w8CoRYQy36b5BBi5kACsXjoseQ/viewform?usp=pp_url&entry.951739097=Also+send+me+RESI+seminar+announcements',
    '/ask-Cryptographic-Resilience': '/ask-resilience/',
    '/ask-academia-AI-safety': '/ask-academia/',
    '/workshops/safe-by-design-superintelligence/code-of-conduct': '/code-of-conduct/', '/mission': '/about/', '/announcements': '/news/', '/home-announcements': '/' },
});
