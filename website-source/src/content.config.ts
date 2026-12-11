import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob, file } from 'astro/loaders';
import { isSeriesEvent } from './lib/event-announcement-policy';

// People, visitors and affiliated groups are editable without touching markup.
// Non-founder People profiles with photos also feed Home’s rotating team grid.
// Each person is one markdown file in content/people/: frontmatter holds the
// facts (name, group, order, photo, link, publications); the body is the bio.
// `summary` is the one-line credential used where a person is named outside
// the People page (the founders on the homepage).
const people = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/people' }),
  schema: z.object({
    name: z.string(),
    group: z.enum(['founders', 'research', 'advisors', 'operations']),
    order: z.number(),
    summary: z.string().optional(),
    photo: z.string().optional(),
    url: z.url().optional(),
    wikipedia: z.url().optional(),
    role: z.string().optional(),
    publications: z
      .array(
        z.object({
          title: z.string(),
          authors: z.string().optional().default(''),
          venue: z.string().optional().default(''),
          url: z.string().optional(),
        }),
      )
      .optional()
      .default([]),
  }).refine((person) => person.group === 'founders' || person.publications.length <= 2, {
    path: ['publications'],
    message: 'Select at most two publications for a non-founder profile.',
  }),
});

// Visitors are listed alphabetically by last name; `order` preserves the
// file's order because the store itself sorts entries by id. `url` is the
// visitor's own site where they have one, otherwise their institutional
// page; the name links to it.
const visitors = defineCollection({
  loader: file('./content/visitors.json', {
    parser: (text) => JSON.parse(text).map((v: any, i: number) => ({ id: v.name, order: i, ...v })),
  }),
  schema: z.object({
    name: z.string(),
    affiliation: z.string(),
    status: z.enum(['past', 'planned']).default('planned'),
    url: z.url().optional(),
    order: z.number(),
  }),
});

// Affiliated research communities, in the order RESI lists them.
const affiliated = defineCollection({
  loader: file('./content/affiliated.json', {
    parser: (text) => JSON.parse(text).map((v: any, i: number) => ({ id: v.name, order: i, ...v })),
  }),
  schema: z.object({ name: z.string(), url: z.string().optional(), order: z.number() }),
});

// Legacy partner collection retained for compatibility. Draft C grant
// acknowledgments are centralized in src/data/institute.ts.
const partners = defineCollection({
  loader: file('./content/partners.json', {
    parser: (text) => JSON.parse(text).map((v: any, i: number) => ({ id: v.name, order: i, ...v })),
  }),
  schema: z.object({ name: z.string(), url: z.string().optional(), order: z.number() }),
});

// The papers shown on the Research page, with a description of what each
// does. `placement` retains the collection tags and assigns working-group
// papers to their existing groups. Citation style is settled
// in content/_SELECTED-RESEARCH-README.md.
const selectedResearch = defineCollection({
  loader: file('./content/selected-research.json', {
    parser: (text) =>
      JSON.parse(text).map((v: any, i: number) => ({ id: v.title, order: i, ...v })),
  }),
  schema: z.object({
    title: z.string(),
    authors: z.string().optional().default(''),
    venue: z.string().optional().default(''),
    url: z.string().optional(),
    note: z.string(),
    relationship: z.string().default('Prior work by researchers now associated with RESI'),
    featured: z.number().optional(),
    // Short headings and explanatory copy from Shafi's six research examples.
    // Full, verified citations remain in the canonical fields above.
    highlight: z
      .object({
        id: z.string(),
        title: z.string(),
        tag: z.string(),
        summary: z.string(),
        byline: z.string().optional(),
        caveat: z.string().optional(),
      })
      .optional(),
    topic: z.string().optional(),
    problem: z.string().optional(),
    limitation: z.string().optional(),
    conferenceNote: z.string().optional(),
    // An optional stable anchor, so prose elsewhere on the page can link to
    // this exact entry rather than to the section.
    anchor: z.string().optional(),
    placement: z.enum([
      'selected',
      'verification',
      'control',
      'limits',
      'cryptography',
      'ai-assisted',
      // One placement per working group, not one shared bucket: two groups
      // sharing "working-groups" would each have shown the other's papers.
      'wg-game-theoretic-foundations',
      'wg-legal-alignment',
      'wg-data-attribution',
    ]),
    order: z.number(),
  }),
});

// Updates and events are sourced entries. See the README in each folder
// before adding a new announcement or convening.
const updates = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './content/updates' }),
  schema: z.object({
    title: z.string().trim().min(1),
    homepageTitle: z.string().trim().min(1).optional(),
    homepageSummary: z.string().trim().min(1).optional(),
    date: z.coerce.date(),
    summary: z.string().trim().min(1),
    category: z.enum(['From the institute', 'Press', 'Research']),
    url: z.url(),
    source: z.string().trim().min(1),
    // Publisher attribution does not turn RESI's paraphrase into a quotation.
    summaryFormat: z.enum(['plain', 'quote']).default('plain'),
    homepage: z.enum(['auto', 'exclude', 'review']).default('auto'),
    homepageReviewReason: z.string().trim().min(1).optional(),
    outlet: z.string().optional(),
    byline: z.string().optional(),
  }).superRefine((update, ctx) => {
    if (update.homepage === 'review' && !update.homepageReviewReason) {
      ctx.addIssue({
        code: 'custom',
        path: ['homepageReviewReason'],
        message: 'Record the specific promotion uncertainty for Rachel when homepage is review.',
      });
    }
  }),
});

const events = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './content/events' }),
  schema: z.object({
    title: z.string(),
    // Required classification prevents a generic new record silently becoming
    // a community announcement. See docs/website/EVENT-ROUTING.md.
    eventType: z.enum(['community', 'seminar', 'reading-group', 'working-group', 'other']),
    audience: z.enum(['public', 'unspecified']).default('unspecified'),
    homepage: z.enum(['auto', 'include', 'exclude']).default('auto'),
    // Exceptional series/group promotions point back to their canonical entry.
    detailsHref: z.string().regex(/^(\/[^/]|https:\/\/)/).optional(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(),
    // Announcement date controls recency in the shared Home feed; event dates
    // remain the attendance dates shown in the calendar block.
    announced: z.coerce.date().optional(),
    announcementLabel: z.string().optional(),
    // Add only when Rachel explicitly approves a retrospective Home announcement.
    pastAnnouncement: z.object({
      date: z.coerce.date(),
      label: z.string().optional(),
      description: z.string().optional(),
    }).optional(),
    description: z.string().optional(),
    // Approved detail-page copy; compact announcement cards keep description.
    overview: z.string().trim().min(1).optional(),
    interestNote: z.string().trim().min(1).optional(),
    registrationStatus: z.object({
      label: z.string().trim().min(1),
      message: z.string().trim().min(1),
      followUp: z.object({
        linkLabel: z.string().trim().min(1),
        linkUrl: z.url(),
        afterLink: z.string().trim().min(1),
      }).optional(),
    }).optional(),
    panels: z.array(z.string().trim().min(1)).optional().default([]),
    panelDescriptions: z.record(z.string(), z.string().trim().min(1)).optional().default({}),
    panelDetails: z.record(z.string(), z.object({
      participants: z.array(z.object({
        name: z.string().trim().min(1),
        affiliation: z.string().trim().min(1).optional(),
      })).min(1),
      moderator: z.string().trim().min(1).optional(),
    })).optional().default({}),
    spotlights: z.object({
      speakers: z.array(z.string().trim().min(1)).min(1),
      moderator: z.string().trim().min(1).optional(),
      titles: z.record(z.string(), z.object({
        title: z.string().trim().min(1),
        working: z.boolean().optional(),
      })).optional().default({}),
    }).optional(),
    interestUrl: z.url().optional(),
    interestLabel: z.string().optional(),
    anchor: z.string().optional(),
    location: z.string(),
    timeLabel: z.string().trim().min(1).optional(),
    attendanceLabel: z.string().trim().min(1).optional(),
    with: z.array(z.string()).optional().default([]),
    // Confirmed participants only, in the order to display. Shown on the
    // event's Events entry and indexed in Search; Home cards stay compact.
    speakers: z.array(z.object({
      name: z.string().trim().min(1),
      affiliation: z.string().trim().min(1).optional(),
      talkTitle: z.string().trim().min(1).optional(),
    })).optional().default([]),
    speakersLabel: z.string().trim().min(1).optional(),
    hosts: z.array(z.string().trim().min(1)).optional().default([]),
    hostsLabel: z.string().trim().min(1).optional(),
    url: z.string().optional(),
  }).superRefine((event, ctx) => {
    if (isSeriesEvent(event.eventType) &&
        (!event.detailsHref || (event.homepage === 'auto' && !event.pastAnnouncement))) {
      ctx.addIssue({
        code: 'custom',
        message: 'Seminars/reading groups/working groups belong in their canonical section. An explicit homepage promotion record requires detailsHref and homepage: include (exclude to withdraw it), or an approved pastAnnouncement. See EVENT-ROUTING.md.',
      });
    }
  }),
});

export const collections = {
  people,
  visitors,
  affiliated,
  partners,
  selectedResearch,
  updates,
  events,
};
