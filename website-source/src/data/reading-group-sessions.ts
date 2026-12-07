import { eventTiming } from '../lib/event-announcement-policy';
import snapshot from './reading-group-session-snapshot.json';

export interface ReadingGroupSession {
  id: string;
  date: string;
  title: string;
  discussionLeaders: string[];
  sourceHref: string;
}

// Last validated public schedule used by Events and Search.
export const readingGroupSessions: ReadingGroupSession[] = snapshot;

export function readingGroupSchedule(now = new Date()) {
  return readingGroupSessions.map(session => {
    const start = new Date(`${session.date}T00:00:00Z`);
    return { ...session, start, timing: eventTiming({ start }, now) };
  });
}
