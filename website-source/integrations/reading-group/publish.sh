#!/usr/bin/env bash
set -euo pipefail

source_checkout="$1"
publication="$2"
snapshot=website-source/src/data/reading-group-session-snapshot.json
source_branch=codex/default-size-90-source
: "${GH_TOKEN:?A scoped RESI publication credential is required}"
gh auth setup-git

require_current() {
  local checkout="$1" ref="$2" current
  current=$(git -C "$checkout" ls-remote origin "refs/heads/$ref" | cut -f1)
  if [[ "$current" != "$(git -C "$checkout" rev-parse HEAD)" ]]; then
    echo "The $ref branch advanced. Retry from the current revision." >&2
    exit 1
  fi
}

release_pr() {
  local checkout="$1" base="$2" topic="$3" title="$4" pr body
  body=$(mktemp)
  printf '%s\n' 'Reading-group schedule update from the public site. The build and publication inventory passed.' > "$body"
  (
    cd "$checkout"
    git -c user.name='RESI Reading Group Sync' -c user.email='reading-group-sync@users.noreply.github.com' commit -m "$title"
    git push origin "HEAD:refs/heads/$topic"
    pr=$(gh pr create --base "$base" --head "$topic" --title "$title" --body-file "$body")
    gh pr merge "$pr" --merge --match-head-commit "$(git rev-parse HEAD)"
  )
}

require_current "$source_checkout" "$source_branch"
require_current "$publication" main

if ! git -C "$source_checkout" diff --quiet -- "$snapshot"; then
  git -C "$source_checkout" add -- "$snapshot"
  release_pr "$source_checkout" "$source_branch" "codex/sync-reading-group-source-$GITHUB_RUN_ID-$GITHUB_RUN_ATTEMPT" 'Update the public reading-group schedule'
fi

require_current "$publication" main
git -C "$publication" add -- events/index.html search/index.html

if ! git -C "$publication" diff --cached --quiet; then
  release_pr "$publication" main "codex/sync-reading-group-publish-$GITHUB_RUN_ID-$GITHUB_RUN_ATTEMPT" 'Publish the reading-group schedule'
fi

python3 - "$publication" <<'PY'
from pathlib import Path
from urllib.request import urlopen
import sys
import time

checkout = Path(sys.argv[1])
routes = ['events', 'search']
for attempt in range(20):
    matched = []
    for route in routes:
        try:
            with urlopen(f'https://resi.org/{route}/?reading-group-sync={time.time_ns()}', timeout=10) as response:
                if response.read() == (checkout / route / 'index.html').read_bytes():
                    matched.append(route)
        except OSError:
            pass
    if matched == routes:
        print('Live Events and Search match the reviewed build.')
        break
    time.sleep(10)
else:
    raise SystemExit('Could not verify the live reading-group release on Events and Search.')
PY
