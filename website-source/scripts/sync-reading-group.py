"""Refresh public reading-group fields from the published schedule."""
import argparse
from datetime import date
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.request import Request, urlopen

SOURCE = 'https://resi-ai-safety.github.io/reading-group/'
SNAPSHOT = Path(__file__).resolve().parents[1] / 'src/data/reading-group-session-snapshot.json'
MAX_BYTES = 512_000
MONTHS = 'January February March April May June July August September October November December'.split()
SESSION_ID = re.compile(r'session-(\d{4}-\d{2}-\d{2})\Z')
VOID = frozenset('area base br col embed hr img input link meta param source track wbr'.split())


class Sessions(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []
        self.session = None
        self.fields = {}
        self.records = {}

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        identifier = attributes.get('id') or ''
        if identifier.startswith('session-'):
            match = SESSION_ID.fullmatch(identifier)
            if not match or tag != 'div' or self.session:
                raise ValueError(f'Unexpected session anchor: {identifier}')
            day = date.fromisoformat(match[1])
            if day in self.records:
                raise ValueError(f'Duplicate session date: {day}')
            self.session = (day, len(self.stack))
            self.fields = {'h3': [], 'p': []}
        elif self.session and len(self.stack) == self.session[1] + 1 and tag in self.fields:
            self.fields[tag].append([])
        if tag not in VOID:
            self.stack.append(tag)

    def handle_data(self, text):
        if self.session:
            index = self.session[1] + 1
            if len(self.stack) > index:
                field = self.stack[index]
                if field in self.fields and self.fields[field]:
                    self.fields[field][-1].append(text)

    def handle_endtag(self, tag):
        if tag not in self.stack:
            return
        index = len(self.stack) - 1 - self.stack[::-1].index(tag)
        if self.session and index <= self.session[1]:
            if index != self.session[1]:
                raise ValueError('Unclosed session card')
            day, _ = self.session
            headings = [plain(parts) for parts in self.fields['h3']]
            paragraphs = [plain(parts) for parts in self.fields['p']]
            expected_date = f'{MONTHS[day.month - 1]} {day.day}, {day.year}'
            if len(headings) != 1 or not headings[0] or len(headings[0]) > 200 or paragraphs.count(expected_date) != 1:
                raise ValueError(f'Missing or mismatched title/date for {day}')
            labels = [match[1] for p in paragraphs if (match := re.fullmatch(r'Discussion leaders?:\s*(.*)', p, re.I))]
            if len(labels) > 1 or (not labels and len(paragraphs) != 1):
                raise ValueError(f'Unrecognized discussion leader line for {day}')
            names = labels[0] if labels else ''
            leaders = [] if names.casefold() in {'', 'tbd', 'to be announced'} else [
                name.strip() for name in re.split(r',\s*(?:and\s+)?|\s+and\s+', names)
            ]
            if any(not name or len(name) > 100 for name in leaders):
                raise ValueError(f'Invalid discussion leader for {day}')
            self.records[day] = {
                'id': f'reading-group-{day}', 'date': day.isoformat(), 'title': headings[0],
                'discussionLeaders': leaders, 'sourceHref': f'{SOURCE}#session-{day}',
            }
            self.session = None
        del self.stack[index:]


def plain(parts):
    text = ' '.join(''.join(parts).split())
    if any(ord(c) < 32 or c in '<>' for c in text):
        raise ValueError('Session fields must be plain text')
    return text


def parse_schedule(html, previous):
    parser = Sessions()
    parser.feed(html)
    parser.close()
    if parser.session or not parser.records:
        raise ValueError('The published page did not provide a complete schedule')
    missing = {entry['date'] for entry in previous} - {day.isoformat() for day in parser.records}
    if missing:
        raise ValueError(f'Published sessions disappeared and need review: {", ".join(sorted(missing))}')
    return [parser.records[day] for day in sorted(parser.records, reverse=True)]


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--html', type=Path, help='Use a local copy for preview or testing.')
    args = cli.parse_args()
    if args.html:
        html = args.html.read_text(encoding='utf-8')
    else:
        request = Request(SOURCE, headers={'User-Agent': 'RESI Reading Group Schedule Sync'})
        with urlopen(request, timeout=20) as response:
            if response.geturl() != SOURCE or response.headers.get_content_type() != 'text/html':
                raise ValueError('Unexpected schedule source')
            body = response.read(MAX_BYTES + 1)
            if len(body) > MAX_BYTES:
                raise ValueError('Schedule page exceeds the expected size')
            html = body.decode('utf-8')
    previous = json.loads(SNAPSHOT.read_text())
    sessions = parse_schedule(html, previous)
    if sessions == sorted(previous, key=lambda session: session['date'], reverse=True):
        print(f'No changes in {len(sessions)} public sessions')
        return
    SNAPSHOT.write_text(json.dumps(sessions, indent=2, ensure_ascii=False) + '\n')
    print(f'Validated {len(sessions)} public sessions')


if __name__ == '__main__':
    main()
