"""Stage Events and Search changes only when all other page content matches production."""
from pathlib import Path
import re
from shutil import copyfile
import sys

UPCOMING = re.compile(r'<section\b[^>]*\bid="upcoming-reading-group"[^>]*>.*?</section>', re.S)
PAST = re.compile(r'<div\b[^>]*\bdata-past-event="reading-group"[^>]*>.*?</article>\s*</div>', re.S)
SEARCH_ROW = re.compile(r'<li\b[^>]*\bdata-search="[^"]*"[^>]*>.*?</li>', re.S)
SESSION_LINK = re.compile(r'href="/events/?#reading-group-\d{4}-\d{2}-\d{2}"')


def without_reading_group(route, html):
    if route == 'events':
        html, sections = UPCOMING.subn('', html)
        if sections != 1:
            raise ValueError('Expected one Upcoming Reading Group Sessions section')
        return PAST.sub('', html)
    return SEARCH_ROW.sub(lambda match: '' if SESSION_LINK.search(match[0]) else match[0], html)


def main():
    dist, publication = (Path(value).resolve() for value in sys.argv[1:])
    for route in ['events', 'search']:
        rendered = dist / route / 'index.html'
        existing = publication / route / 'index.html'
        if without_reading_group(route, rendered.read_text()) != without_reading_group(route, existing.read_text()):
            raise ValueError(f'Unrelated changes on {route} must be resolved before the automatic release.')
    for route in ['events', 'search']:
        page = Path(route) / 'index.html'
        copyfile(dist / page, publication / page)


if __name__ == '__main__':
    main()
