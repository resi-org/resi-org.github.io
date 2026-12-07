import { institute } from './institute';
import records from './seminars.json';
import { normalizeSeminarListing } from '../lib/seminar-listings';

export default {
  ...records,
  upcoming: records.upcoming.map(talk => normalizeSeminarListing(talk, institute.talks)),
  talks: records.talks.map(talk => normalizeSeminarListing(talk, institute.talks)),
};
