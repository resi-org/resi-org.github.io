# RESI repository entry point

This `main` branch contains generated GitHub Pages output for resi.org. Do not hand-edit generated HTML/CSS to add events, seminars, groups, news or other site content.

## Find the editable source first

The continuing editable source is `website-source/` on branch `codex/default-size-90-source` in this same repository. Read that branch's root `AGENTS.md`, then `website-source/docs/website/START-HERE.md` and `EVENT-ROUTING.md` before making content changes. Use a separate clean worktree when the current checkout has unrelated changes; never reset/clean or replace someone else's work. Do not merge the source branch into `main`.

## Defaults for short requests such as “add X event/seminar”

- Upcoming community events and other events confirmed open to the public or intended for public promotion belong on Events and are eligible for Home Announcements, using the approved emphasized upcoming-event card.
- Seminars, reading groups and working groups do **not** enter Home by default, even if public. Put seminars in the Events seminar section, reading groups in their participation/group context, and working groups on Research. An explicit homepage instruction overrides this exclusion for a dated activity; link the promoted card to its canonical entry.
- A request to put a seminar “on the website” is not an instruction to feature it on Home. If a generic event's type/audience cannot be inferred from supplied facts, clarify rather than silently promote it.
- Explicit “keep off Home” instructions win. Past events require Rachel's explicit retrospective request; use the quieter past-event style with calendar/aligned header and no outline/button. News keeps its approved current style.
- Home displays at most three entries total: eligible upcoming event announcements first, then newest eligible News and explicitly approved event retrospectives. Date descending/stable ID ascending orders each group; eligibility does not guarantee a slot.

Ordinary valid News automatically enters the shared Home feed from its one source record. Explicit exclusion wins; genuinely uncertain promotion stays off Home as a documented review hold for Rachel. Missing optional Home wording uses validated fallback copy. Read `website-source/content/updates/_README.md` on the continuing source branch.

Apply these shared rules for Adam, Emily and other contributors as well as Rachel. The source schema and `src/lib/event-announcement-policy.ts` enforce the recorded classification/placement. Follow source documentation for fields, canonical destinations, tests and approved responsive card treatment. Do not invent missing facts or disclose private details.

Build/review the source, then publish generated output only within the authorization given in the current conversation. Preserve CNAME, .nojekyll and current independent endpoints. Do not preserve retired /test/ or /site/ exports, source-only files or public review alternatives. Before publication, build current source and run npm run check:publication -- /absolute/publication-checkout from website-source/. Retired paths must return 404, not old copy or a redirect to an old export. Building or adding configuration does not itself authorize a public content change.
