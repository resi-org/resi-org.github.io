// Public session facts imported from the reading-group schedule and checked December 12, 2026.
// Add confirmed sessions here; do not invent omitted weeks, leaders or end times.
// These canonical Events records do not enter Home Announcements.
import { eventTiming } from '../lib/event-announcement-policy';

export interface ReadingGroupSession {
  id: string;
  date: string;
  title: string;
  discussionLeaders: string[];
  sourceHref: string;
}

export const readingGroupSessions: ReadingGroupSession[] = [
  {
    "id": "reading-group-2026-12-09",
    "date": "2026-12-09",
    "title": "Subliminal Learning and Internal Representations of Concepts in LLMs",
    "discussionLeaders": ["Ben Church"],
    "sourceHref": "https://resi-ai-safety.github.io/reading-group/#session-2026-12-09"
  },
  {
    "id": "reading-group-2026-12-02",
    "date": "2026-12-02",
    "title": "Subliminal Learning",
    "discussionLeaders": ["Miranda Christ"],
    "sourceHref": "https://resi-ai-safety.github.io/reading-group/#session-2026-12-02"
  },
  {
    "id": "reading-group-2026-11-18",
    "date": "2026-11-18",
    "title": "Existential Risk II",
    "discussionLeaders": [
      "Jonathan Shafer"
    ],
    "sourceHref": "https://resi-ai-safety.github.io/reading-group/#session-2026-11-18"
  },
  {
    "id": "reading-group-2026-11-11",
    "date": "2026-11-11",
    "title": "Existential Risk I",
    "discussionLeaders": [
      "Jonathan Shafer"
    ],
    "sourceHref": "https://resi-ai-safety.github.io/reading-group/#session-2026-11-11"
  },
  {
    "id": "reading-group-2026-11-04",
    "date": "2026-11-04",
    "title": "Sandbagging: Capability Hiding and Capability Elicitation",
    "discussionLeaders": [
      "Anastasiia Struss",
      "Miranda Christ"
    ],
    "sourceHref": "https://resi-ai-safety.github.io/reading-group/#session-2026-11-04"
  },
  {
    "id": "reading-group-2026-10-21",
    "date": "2026-10-21",
    "title": "AI Safety Incidents in the Wild",
    "discussionLeaders": [
      "Miranda Christ",
      "Greg Gluch"
    ],
    "sourceHref": "https://resi-ai-safety.github.io/reading-group/#session-2026-10-21"
  },
  {
    "id": "reading-group-2026-10-14",
    "date": "2026-10-14",
    "title": "Heuristic Defenses",
    "discussionLeaders": [
      "Miranda Christ"
    ],
    "sourceHref": "https://resi-ai-safety.github.io/reading-group/#session-2026-10-14"
  },
  {
    "id": "reading-group-2026-10-07",
    "date": "2026-10-07",
    "title": "The Emergence of Modern Cryptography",
    "discussionLeaders": [
      "Tal Herman"
    ],
    "sourceHref": "https://resi-ai-safety.github.io/reading-group/#session-2026-10-07"
  }
];

export function readingGroupSchedule(now = new Date()) {
  return readingGroupSessions.map(session => {
    const start = new Date(`${session.date}T00:00:00Z`);
    return { ...session, start, timing: eventTiming({ start }, now) };
  });
}
