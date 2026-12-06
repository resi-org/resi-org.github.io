# David Bau seminar and opening-workshop archive, December 6, 2026

Adam requested adding David Bau's upcoming seminar to Events without a location and marking the December 4 opening workshop as completed. Adam supplied the title, abstract and biography verbatim, with Wednesday, 3–4 p.m. The upcoming Wednesday is December 9, 2026, in the established Eastern time zone.

## Scope

- Canonical upcoming seminar: `src/data/seminars.json`, stable ID `david-bau-2026-12-09`. Reuse the existing upcoming-seminar card and accessible abstract/biography disclosure. No venue, address, room or homepage promotion.
- Opening workshop: retain the December 4 date, canonical detail URL, Events anchor, 26-session program, participants, portraits and credits. Use the existing shared past-event card and build-time Cambridge timing. Rebuilding removes the expired Home shortcut and homepage announcement automatically, without adding a retrospective.
- Events community heading and shared section link drop “Upcoming”, since that section retains historical workshops too. No section layout or new visual treatment.
- Workshop detail explicitly says it has concluded. Past-tense overview, no expired capacity/waitlist invitation, no provisional session-time note. Keep venue information, practical links and conduct policy as historical reference.
- Search uses the same seminar text and updated workshop copy.

## Verification and publication

Prepared from continuing source `be19a6a` and production `8133805` in separate clean source/publication checkouts. Preserve unrelated draft PR150 and all independent endpoints, including the recently updated stego-game route. Source and generated main remain separate.

Published and live verified through source PR506 (`0398195`), generated-only PR507 (`010830b`) and successful Pages run `47679896393`. Actual Home/Events/Search/workshop HTML match the reviewed build. All 1280/390/320px live checks pass, including keyboard/pointer disclosure, Search fragment navigation, no David venue, the preserved 26-session program, expired-invitation removal and no overflow. The local preview has been stopped. Full evidence and original preparation results are recorded in CHANGELOG, WORKLIST and the task's `output/bau-dec6/` directory.
