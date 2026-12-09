import { showVisitingResearchers } from './visibility';

export interface PageSection {
  label: string;
  href: string;
}

// One section inventory drives the desktop header and the in-page mobile menus.
export const pageSections: Record<string, PageSection[]> = {
  '/about': [
    { label: 'How we work', href: '#how-we-work' },
    { label: 'How we define success', href: '#progress' },
    { label: 'FAQ', href: '#questions' },
  ],
  '/research': [
    { label: 'Research outputs', href: '#approach' },
    { label: 'Research areas', href: '#areas' },
    { label: 'Working groups', href: '#concentration' },
    { label: 'Foundational research', href: '#evidence' },
  ],
  '/people': [
    { label: 'Founders', href: '#founders' },
    { label: 'Research team', href: '#research' },
    { label: 'Advisors', href: '#advisors' },
    ...(showVisitingResearchers ? [{ label: 'Visitors', href: '#visitors' }] : []),
    { label: 'Join us', href: '#get-involved' },
    { label: 'Affiliated groups', href: '#affiliated' },
  ],
  '/events': [
    { label: 'Workshops', href: '#upcoming-workshops' },
    { label: 'Seminars', href: '#upcoming-seminars' },
    { label: 'Reading group', href: '#upcoming-reading-group' },
    { label: 'Past events', href: '#past-events' },
  ],
};
