import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://resi.org',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  redirects: {
    '/seminar-signup': 'https://docs.google.com/forms/d/e/1FAIpQLSc6s3Vw8bT2lt6H1iCW8_XfXrQf3QJtVO0Du56JzmdT9VfJww/viewform',
    '/ask-Cryptographic-Resilience': '/ask-resilience/',
    '/ask-academia-AI-safety': '/ask-academia/',
    '/workshops/safe-by-design-superintelligence/code-of-conduct': '/code-of-conduct/', '/mission': '/about/', '/announcements': '/news/', '/home-announcements': '/' },
});
