import records from './seminars.json';
import { normalizeSeminarListing } from '../lib/seminar-listings';

export default {
  ...records,
  upcoming: records.upcoming.map(normalizeSeminarListing),
  talks: records.talks.map(normalizeSeminarListing),
};
