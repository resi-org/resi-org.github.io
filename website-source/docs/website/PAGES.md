## December 20 — ASI Ethics and Fairness interest form

The [ASI Ethics and Fairness interest page](https://resi.org/ethicsgroup-interest/) is available by direct link. Its source is `src/pages/ethicsgroup-interest.astro`. The previous mixed-case address is retired with no redirect. The heading and Chloé Bakalar’s linked credit come from the `ethics-and-superintelligence` record in `src/data/groups.ts`. The embed and “Open in Google Forms” link use the same responder URL. Keep `noindex, nofollow` and leave this page out of navigation, site search, the sitemap, and other listings.

## December 17 — Mailing list preview

[Join the RESI mailing list](https://resi.org/subscribe/) uses `src/pages/subscribe.astro`. Keep it unlisted with `noindex, nofollow`. It has no entry in navigation, Search or the sitemap. Only this page’s footer points to its own form. The form validates choices and fields entirely in the browser and has no submission endpoint.

The usual footer, People → Join us, Events and the News fallback still use the existing Google Form for announcements. The additional People link goes through `/seminar-signup/` for announcements and weekly talks.

## December 15 — Quantum working group interest form

The direct-link page at `/quantumgroup-interest/` uses `src/pages/quantumgroup-interest.astro`. Rachel approved linking it from the expanded details of [Greg Gluch’s December 16 talk](https://resi.org/events/#greg-gluch-2026-12-16). Keep the form page unindexed and out of navigation, the sitemap and standalone Search results. The embedded Google Form and its fallback link share a responder URL. The form collects interest in Greg Gluch’s group, including meeting format and availability. No schedule or remote option is confirmed.

## December 14 — December 4 workshop archive

The archived workshop shows the date and hours together, followed by the city and attendance format. Feedback from participants precedes the compact program. Seven anonymous quotes appear immediately and “View more feedback” reveals four more directly below them. “View less feedback” follows the last card. Both groups use `WorkshopFeedbackCards.astro` with the selections in `WorkshopLayoutPreview.astro`. The program retains its breakfast entry and three game notes as plain text. The former directions anchor resolves to the city in the introduction. The Code of conduct page links back to the workshop root.

## December 11 — unlisted hospitality internship routes

[Office Coordinator, Hospitality Operations](https://resi.org/officecoord/) links to [the open, embedded Google application](https://resi.org/officecoord-apply/). Both pages use `src/components/CoordinatorHeader.astro` for the role details and back links. The routes use noindex and are omitted from People, Search and the sitemap. Both the Google Form embed and its privacy notice are controlled by acceptingApplications in src/data/hospitality-application.json. [Release brief](briefs/office-coordinator-internship-2026-12-11.md).

## December 13 — Blog

Use [Subscribe via RSS](https://resi.org/blog/rss/) for email links, Search and the small “RSS feed” link below the blog heading. The page in `src/pages/blog/rss/index.astro` shows the feed address even without JavaScript. Its copy button copies that address. Keep `/blog/rss.xml` as the feed for readers and automatic discovery. Both paths live in `src/data/blog.ts`.

`/blog/` lists RESI’s blog posts, source `src/pages/blog/index.astro`. `/blog/rss.xml` is the RSS feed, source `src/pages/blog/rss.xml.ts`; the shared Base layout points every page’s head at it. Both read `src/data/blog.ts`, which holds each post’s title, date, authors, description, summary and share image. To add a post, add its record there and create its page at `src/pages/blog/<slug>.astro`, reading its metadata with `blogPost('<slug>')`; `tests/blog.test.mjs` fails when records and pages disagree. Also add the post to `public/sitemap.xml`, give it a manual Search entry in `src/pages/search.astro`, and add a News record if it should appear on News and Home. Blog is a header menu item after News, in `src/components/Header.astro` (Adam’s request, December 11). Visitors also reach the index from a post’s “← Blog” link and from Search.

`/blog/covert-communication-defense/` is RESI’s first blog post, source `src/pages/blog/covert-communication-defense.astro`. The text is the authors’ manuscript (Adam holds the working copy); edit wording in the page file. The two figures, their styles and the Figure 2 script live in the same file. `/blog/covert-communication-defense.html` forwards to it from `public/blog/`. Its News record is `content/updates/2026-12-11-covert-communication-defense.md`; Search has one manual entry for the page in `src/pages/search.astro`. Adam retired the older direct-link draft on December 11: `blog/drafts/collusion.html` now only forwards to the post (it is an independent file on main, not built from source). The two static figure images beside it remain for use outside the site.

## December 7: seminar signup shortcut — Rachel’s corrected destination

`/seminar-signup/` is an Astro-generated redirect defined in `astro.config.mjs`. Rachel’s later December 7 instruction makes its destination the dedicated RESI Announcements + Weekly Talks form (`1FAIpQLSc6s3Vw8bT2lt6H1iCW8_XfXrQf3QJtVO0Du56JzmdT9VfJww`), without prefilled responses. This supersedes the earlier same-day general-form/checked-seminar routing. People’s “Join announcements + weekly talks” button uses `institute.talks`. As of December 15, the Events introduction uses the general RESI mailing list and office seminar registration links directly to Rachel’s RESI email. `institute.announcements` retains the separate general-announcements form; both forms remain active. Update the redirect and its existing regression check together when Rachel changes the approved destination.

## December 1 — temporary Home workshop access

Rachel approved the narrower225px right-hand workshop shortcut, with355px opening/definition and full600px final paragraph/actions below. HomePage.astro and HomeWorkshopShortcut.astro use canonical event facts and the existing timing policy; at650px/below the box follows the opening paragraph and Safe by design definition, before the final bridge. Program and directions links directly to the canonical workshop; closed registration is visible. No new navigation, registration route or public preview page. The normal Announcements feed/lower Home sections remain unchanged. This narrowly supersedes the November30 intro-event removal while the December4 event is current; publication/live status is in CHANGELOG.

## November 28 retired public exports

/test/ and /site/ are obsolete and must not serve content. Their complete generated/source trees were removed from publication through PR447, including text payloads and scripts; all121 retired-URL checks return404. They are not current compatibility endpoints. npm run check:publication validates the reviewed dist HTML/current operational endpoints before a release. Existing aliases to current pages, unlisted current letterhead, current researcher role and canonical workshop/policy remain.

## Workshop alternatives offline — November27 current status

The three RESI preview routes have been removed: sourcePR431/474a148; generated-onlyPR432/c392838; successfulPages46080516103 and exact API built revision. All nine tested old URL forms (slash/no slash/index.html) return404 without a program. Canonical workshop remains HTTP200 and byte-for-byte identical to selected compact release. Archived route wrappers/reusable designs remain outside page generation; do not restore public alternatives without Rachel’s new request.

The original separate Sites preview was permanently deleted after Rachel’s explicit action-time confirmation on November27. Browser UI reported Site deleted, and a fresh Sites inventory excludes the project. Its former host returns HTTP403 without workshop content; the three retired RESI routes return404. Current canonical workshop remains HTTP200 and byte-identical to production. Complete version38source history and built files remain in output/retired-workshop-sites-backup-nov27 in the isolated two-options checkout; newer alternatives remain in the non-routable archive and source history. No alternative is publicly served, and none may be republished without new authorization.

## Workshop option 3 — November 27 current selection

Canonical /workshops/safe-by-design-superintelligence/ now selects layout="compact", preview={false}, from WorkshopLayoutPreview.astro. Compact square crops in src/data/workshop-compact-portraits.ts now serve canonical and compact preview; People/Home and the larger integrated alternative remain independent. src/data/workshop-participant-portraits.ts also owns selected People-image credits keyed by asset, including Miranda/Anna Lu. Current Program content/anchors are shared and unchanged. Publication/live evidence: briefs/workshop-layout-options-2026-11-27.md.

## Workshop introduction — November16 approved release

Standalone workshop uses the combined subtitle (frontier labs, safety organizations, and academia),22px desktop/19.5px phones; small opening paragraph removed. Shared event data, metadata, Home/Events/Search stay unchanged. Publication/live verification recorded in CHANGELOG/WORKLIST.

# RESI page references

**Workshop detail page, November14 — published/live verified:** /workshops/safe-by-design-superintelligence/ reads the canonical workshop event record; src/data/workshop-portraits.ts and WorkshopPortrait.astro supply final static portraits. detailsHref connects Home/Events links and Search; sitemap includes the route. #program is retained under Panels. Credits, when present, use Base's before-footer slot. Existing /events#workshop remains. Source PR227 and production PR228 are merged; live900/390px navigation/layout verified. [Launch record](briefs/workshop-launch-2026-11-14.md).

November 11 Operations update (WORKLIST OP1), published and live verified through PR 163: People uses the shared Person component in an Operations-only two-column desktop grid, Emily left and Rachel right; phones retain stacked rows. Both role labels and approved no-name-repeat bios come from content/people. Rachel's approved photo is public/people/rachel-sipser.png with default shared portrait framing, unchanged pixels. Search inherits both profiles. That Operations release did not change Home; the subsequent November 11 team-photo rule below now includes Operations automatically. Rachel's final bio uses communications, community-building and organizational development, with “advancing new initiatives” and “rigorous research,” rather than naming individual channels.

Paths are relative to website-source/. The implementation holds current copy; this reference records purpose, sources and dependencies without duplicating each paragraph. Reconciled November 2, 2026.

| Page | Purpose and source | Connections and open work |
| --- | --- | --- |
| Home `/` | Introduce RESI and safe by design; announce activity; show cryptography precedent, founders, key areas and support. src/pages/index.astro; components/HomePage.astro, WorkshopCallout.astro, ResearchAreaCards.astro, ResearchTeamMosaic.astro. | Shares people/framing, area data and announcements. The cryptography precedent ends with right-aligned Explore foundational work by RESI researchers → /research#evidence (12px gap above); Research community links Meet the team and Join us → /people#get-involved. Outlined event styling is published (PR 71). Three-item combined News/Events feed, category labels and aligned event layout are published through PR 72. Workshop counterpart is on Events. November30 approved layout removes the intro event feature: full-width H1/prose and four intro actions (Research Program, Seminars and Workshops, Join our reading group, Support our work). Workshop remains in the normal Announcements feed and on Events/detail page. This supersedes the November5 placement/mobile alternatives and the November30 title preview; see CHANGELOG for release evidence. |
| About `/about` | Explain interdisciplinary independence, approach, success and FAQ. src/pages/about.astro; facts/FAQ in src/data/institute.ts. | Intro actions: Meet the team → /people, Research Program → /research, Seminars and Workshops → /events, Support our work → /support. Preserve the success invitation. M1/M2/M3/M5/M6 editorial work remains. Visitor links follow visibility flag. |
| Research `/research` | Outputs, all areas, groups and foundational papers. src/pages/research.astro; src/data/research-agenda.json, groups.ts; content/selected-research.json and publication helpers/components. | Match Home areas, People leadership links, selected papers and Search. Intro actions: Meet the team → /people; Seminars and Workshops → /events; Join our reading group → current external reading-group site; Support our work → /support. Preserve #approach, #areas, #concentration, #evidence and individual IDs. Anat’s group and the balanced twelve-card layout were published/live verified November 9 (W1, PR 147); adversary wording remains open. |
| People `/people` | Founders, research team, advisors, operations, affiliations and participation. src/pages/people.astro; content/people/, affiliated.json, visitors.json; src/data/visibility.ts. | Intro actions: Research Program → /research; Seminars and Workshops → /events; Join our reading group → current external reading-group site; Support our work → /support. portraits.ts affects Home too. The Research team is alphabetical by last name (Adam, November 27); founders remain separate. Visitors hidden. Join us has Work at RESI, Visit, external research fellowships and AI Safety Reading Group. Published and live verified November 8 through PR 129; matching Search entries are live. November 8 PR 133 puts Reading Group before Fellowships when stacked at 570px or below, while desktop retains Fellowships left / Reading Group right. Preserve #get-involved, #culture, #work-at-resi, #research-fellowships, forms and mailing lists. Work has culture, an AI Safety Researcher link to `/jobs/ai-safety-researcher/` (November24 approved full-page release; earlier PR364 linked directly to AJO), then the preserved dated hiring outlook. The full role page links to AJO for applications; see H6 and briefs/researcher-job-page-2026-11-24.md for release status. Search includes both added cards. Intro revision remains pending. |
| News `/news` | Dated announcements/coverage with actual sources. src/pages/news.astro; content/updates/; src/lib/announcements.ts. | Home uses the same news records, merged with community event records from content/events/. News filters the combined source to News only. Home uses the shared three-slot selector with eligible upcoming events first; ordinary valid News defaults to inclusion, with explicit exclusion/review holds. Preserve title links, IDs, summaries and publisher attribution; quotation mode is explicit. See content/updates/_README.md. Workshop content comes from the same reusable event record on Home and Events. |
| Events `/events` | `src/pages/events.astro`, `src/data/events-intro.ts`, `src/data/seminars.json`, `src/data/reading-group-sessions.ts`, `src/data/event-people.ts`, `src/components/EventNameLinks.astro` and `content/events/`. | Two prose introductions. Upcoming seminars and talks includes workshops. Reading group sessions remain separate. Past events combines all three formats. Use People bios or verified personal sites for names on this page. Preserve old anchors, the shared Zoom link, signup routes, Search and the section menu. See [event routing](EVENT-ROUTING.md). |
| Support `/support` | Giving, contact, urgency, people/compute and institutional case. src/pages/support.astro; contact/giving facts in institute.ts. | Cross-links to People/Research. Preserve current cards, heading and bold contact. Deck improvements are lower priority; regional claims need confirmation. |
| Search `/search` | Find people, areas, groups, papers and institutional content. src/pages/search.astro plus collections/data. | Some excerpts are manual: update them alongside copy. Hidden visitors stay excluded. Verify query behavior before reviving an older bug report. |
| Privacy, 404, redirects | Actual hosting/data handling, navigation and recovery. src/pages/privacy.astro, 404.astro; astro.config.mjs; public/robots.txt and sitemap.xml. | Check actual service use, canonical links, discovery and aliases when routes/services change. |
| Letterhead `/letterhead/` (unlisted) | Blank Word, PDF and LaTeX stationery downloads. `src/pages/letterhead.astro`; generic files and preview in `public/letterhead/`. | Adam requested direct-link access only on November 14. `Base.astro` supplies an optional `noindex` directive. Keep this page out of navigation, Search, sitemap and public inbound links. The blank templates contain no recommendation letter or personal signature. |
| Independent endpoints | Repository directories ask/, dinner-rsvp/, inaug/, lunch/, reading-group/ and seminar-zoom/ outside the Astro build. | Preserve them during publication. Lunch and Zoom targets are in root lunch/destination.json and seminar-zoom/destination.json on main. Building Astro does not manage these endpoints; scripts/check-publication.mjs inventories their HTML. |

## Shared source map

| Concern | Files |
| --- | --- |
| Layout/metadata/common scripts | src/layouts/Base.astro; src/data/seo.ts holds RESI's organization identity and homepage description. Base supplies page-specific Open Graph/X cards and homepage-only ResearchOrganization JSON-LD. |
| Explanatory controls and mobile H1s | Disclosure.astro / DisclosureControl.astro, lib/disclosure.ts, styles/disclosures.css; Base.astro hover lifecycle. December 7 published disclosure layout: equal bottom/right insets while closed; control stays at that same position while content opens below. Shared body clearance and horizontal rails for adjacent unboxed rows (WORKLIST D22). FAQ stays inline/click-only/no hint; papers retain hover and author-line bottom alignment. structure.css / HomePage.astro scale opening H1s +10% up to600px. See DESIGN/brief for current publication state. |
| Header/footer | src/components/Header.astro, Footer.astro |
| Sections, contents and onward actions | Section.astro, PageShortcuts.astro, SectionLinks.astro, IntroActions.astro |
| Announcement lifecycle and treatments | src/lib/event-announcement-policy.ts, src/lib/announcements.ts, WorkshopCallout.astro, content/events/; explicit pastAnnouncement opt-in for retrospective Home promotion |
| Type/color/spacing/layout | src/styles/global.css, structure.css, scoped component styles |
| People/photos | content/people/, src/lib/portraits.ts, Person.astro, Founder.astro, ResearchTeamMosaic.astro |
| Institutional facts/contacts/FAQ | src/data/institute.ts |
| Areas/groups/papers | src/data/research-agenda.json, groups.ts, content/selected-research.json, src/lib/publications.ts, publication-display.ts |

## Sources and maintenance

Rachel is the editing contact. A change's factual source may be approved public copy, lead confirmation, an original paper, event announcement or reviewed document. Record that source with its work item instead of presuming one institutional approver for every page.

Review events/opportunities when facts change and after dates pass. Check people, affiliations, contacts, giving and forms during substantive updates and before handoff. A periodic site review is proposed in WORKLIST; no recurring automation is scheduled.

For an edit, check related content, navigation, Search, metadata, stable IDs, accessibility and phone layout. Update this reference when structure or source ownership changes; do not copy every small wording edit here.

## Event contribution routing

Apply [EVENT-ROUTING.md](EVENT-ROUTING.md) to short event/seminar/group requests. Community/public events share Home/Events records; seminars stay in their seminar section by default, reading groups in their participation context, and working groups on Research. Explicit seminar/group Home promotions link to their canonical entry and do not appear a second time under Community events. `event-announcement-policy.ts` enforces homepage eligibility; `content.config.ts` requires classification.

November 5 People order: Join us (#get-involved) precedes Affiliated groups (#affiliated), including the On this page links. Preserve the separate preview-only careers content; the reorder release uses the restored live section.

November 8 Home placement published (E14, PR 131): Announcements returns after Founders/research community, before Key research areas, using its unchanged shared cards/feed and anchor. The intro/featured workshop stays in place. Live desktop/mobile verified.

November 11 Home/People portrait dependency: HomePage.astro derives every non-founder profile with a photo from content/people (Research and Operations included), and ResearchTeamMosaic.astro rotates that full roster through 18 slots. New profiles/photos enter on the next normal build/publication with no homepage edit. Founders retain their separate larger treatment; hidden visitors stay hidden. portraits.ts remains the shared framing/asset source. See DESIGN-AND-EDITORIAL’s homepage team-photo rule.

November 12 past-event dependency: all seven seminar archives use validated compact date-only summaries, with original time and location last inside Event details. Chloé keeps About the conversation and uses Biography. Shared WorkshopCallout applies the same location-inside-details rule to every past community event and approved Home retrospective, while upcoming locations stay visible. See DESIGN-AND-EDITORIAL and EVENT-ROUTING.

November 12 workshop lineup dependency: content/events records may carry confirmed `speakers` and `hosts`. WorkshopCallout.astro renders the full list on Events (`lineup="full"`) and names only on Home's hero and Announcements cards (`lineup="names"`); search.astro indexes them. Changing the lineup means rebuilding and publishing Events, Home and Search together.

November 12 homepage-only 01b trial: HomePage.astro scopes the stronger outline/500-weight labels to its four hero-actions buttons, with 6px horizontal padding preserving the desktop row. Shared IntroActions/global button styles, header support, workshop interest and lower-Home Learn more remain unchanged. That homepage-only phase is superseded by the approved outlined-action standard below; the four explicitly preserved treatments remain separate.

November 12 outlined-action standard: Base.astro imports styles/buttons.css for all modern pages. Home, About, Research, People, Support intro actions and 404 share 01b via .button, with Donate online explicitly excluded. Header support, workshop Interest form and lower-Home Learn more remain unchanged; no markup/link change. HomePage owns only its compact 6px row geometry, not a separate appearance rule. See DESIGN-AND-EDITORIAL.

November16 workshop action order: shared WorkshopCallout renders Learn more before Interest form. Featured Home retains text/filled treatments in its bottom row; Events and ordinary Home announcement use an outlined Learn more above filled Interest form at the right, moving to a wrapping row on phones. Details routes and interest URLs remain canonical shared event fields.

November 19 Events heading refinement: the published seminar section label is Upcoming seminars, matching Past seminars. RESI/MIT hosting remains in the introduction; #upcoming-seminars and #seminars are preserved. See CHANGELOG for publication/live evidence.

November19 Events copy: community heading/contents label now Upcoming workshops and other community events; existing #community-events retained. Complete seminar Zoom/time notice is bold via canonical seminars.intro. Upcoming card styling remains a separate preview. See CHANGELOG/WORKLIST.

November19 approval supersedes the earlier seminar-box preview hold: every upcoming seminar automatically uses the reviewed pale-green outlined card, with24px title and introduction/Zoom notice/signup above it. Past seminars retain their compact archive. Community heading reads Upcoming workshops and community events; the On this page link uses Upcoming workshops & events. #community-events/#upcoming-seminars/#seminars unchanged. Canonical renderer/styles: src/pages/events.astro; convention: DESIGN-AND-EDITORIAL; contribution routing: EVENT-ROUTING. See CHANGELOG for publication/live stages.

November19 desktop header preview (D18; not merged/published): src/data/page-sections.ts supplies Header and the existing in-page PageShortcuts inventories for About/Research/People/Events. Header.astro and styles/navigation.css own horizontal hover/focus rows and measured full/collapsed navigation. Desktop in-page bars hide; collapsed/mobile appearance, interactions and section targets remain unchanged. Check both menu locations when adding/removing a section; hidden Visitors follows shared visibility. Source /private/tmp/resi-header-sections-nov19, preview :4454.


November23: D18 desktop header menus approved for publication; DESIGN records the final centered 25px row and shared inventory. The earlier preview-only note is superseded for this reviewed scope. Collapsed/mobile layout remains unchanged. Publication/live evidence follows in CHANGELOG.

November23 D18 is now published/live verified: sourcePR350 / productionPR351 / Pages45222886639. About/Research/People/Events use the shared header/in-page inventory; final geometry/behavior and preserved mobile checks are in CHANGELOG. Earlier preview-only status is superseded.

November24 workshop preview dependency (unpublished4513 only): WorkshopBioLink.astro maps RESI team names/photos and moderator names to canonical /people#<person.id> targets derived from the People collection. Preserve valid People anchors when reviewing this preview;29 link placements reach12 IDs. WorkshopNameLines.astro formats only the17 panelist/spotlight/host captions. Published People/Home/event records remain unchanged. See the current workshop preview brief for review scope and checks.


November24 workshop layout approval: canonical detail page’s reviewed720px layout uses WorkshopBioLink.astro/WorkshopNameLines.astro and src/data/workshop-participant-portraits.ts for People biography links, two-line small captions and selected panel/spotlight images. Canonical event data still owns all roles/affiliations and the approved participant order. See briefs/workshop-layout-release-2026-11-24.md for source/publication/deployment status; People/Home themselves are unchanged.


November24 workshop layout is published/live verified: source PR354 /0a930c4, production PR355 /48e37e9, successful Pages45430831695. The canonical route retains stable anchors and Home/Events/Search links. Live320–1280px, desktop/mobile visual, biography-target and Search navigation checks passed. See the November24 release record; prior local-only status for the reviewed workshop design is superseded.


Preview-only November24 researcher route `/jobs/ai-safety-researcher/` is in isolated output/resi-researcher-page-preview-nov24, not continuing-source application files. Review http://127.0.0.1:4528/jobs/ai-safety-researcher/ . Noindex/no local form/no Search or sitemap/incoming live link. Full page awaits Rachel’s review; live Work at RESI links directly to AJO. See H6/brief.


November24 full job-page release approved: `src/pages/jobs/ai-safety-researcher.astro` owns `/jobs/ai-safety-researcher/`, reusing Base/Section and approved AJO copy. Public/indexable with canonical metadata, dedicated Search entry and sitemap URL; incoming link from People’s Work at RESI card. AJO job33484 remains the application destination; no local form. Supersedes the preview-only route hold above.

November27 design alignment is published/live verified: the job page inherits the same12.75px prose, metadata scale,01b button dimensions and list rhythm as ordinary interior pages, with its article centered at the shared600px width. Do not restore the earlier local16px body/button exception. Shared headings/mobile title enlargement, approved text, metadata, anchors and AJO links remain. Source PR436/production PR437; see H6 and the role-page brief for evidence. All future pages follow the explicit design-inheritance/comparison requirement in AGENTS and DESIGN-AND-EDITORIAL.

November24 header refinement published (D19): connected desktop label/row outline and smaller desktop Support. On this page stays directly after the intro whenever the full header collapses, including intermediate widths. Shared inventory/anchors and mobile layout are unchanged. SourcePR374 / publicationPR375 / successful Pages45489880591; see DESIGN/CHANGELOG.


November25 workshop program/arrival preview: isolated output/resi-workshop-program-preview-nov25 adds src/data/workshop-program.ts for public session times/references, optional spotlights.titles in canonical events schema/data, #schedule and #directions on the existing detail route. #program remains Panels and previous links remain valid. W3 conduct page/contact decision is tracked separately; approved contact hello@resi.org, wording pending Simons-informed review. This preview is not published. See briefs/workshop-program-arrival-conduct-2026-11-25.md.


November25 workshop preview only:4515 now uses Speakers (#speakers), Panelists (legacy #program), RESI research spotlights (#spotlights), Program (#schedule), hosts and Getting here. Speaker detail IDs remain stable. This is Rachel’s reviewed-in-progress name-first trial, not the live baseline; see WORKLIST and briefs/workshop-program-arrival-conduct-2026-11-25.md.


November25 preview-only workshop conduct page: /workshops/safe-by-design-superintelligence/code-of-conduct/ is owned by src/pages/workshops/safe-by-design-superintelligence/code-of-conduct.astro. Exact Rachel-approved December4policy; reporting mailto:hello@resi.org; workshop Getting here links it, and return link targets#directions. Search and sitemap carry the route. No global/footer/homepage policy promotion. W3 implementation complete in4515 preview; publication/live verification pending. See briefs/workshop-program-arrival-conduct-2026-11-25.md.


November25 conduct preview refinement: heading/title Code of conduct; body remains explicitly December4workshop-only at Rachel’s choice. Existing workshop-scoped route retained. Reporting contact is now conduct@resi.org (Rachel’s explicit request), including Search excerpt; general footer hello@resi.org remains. No mailbox/alias administration or publication performed.


November25 conduct preview now general to RESI workshops, seminars and community events, per Rachel’s superseding request. Canonical source src/pages/code-of-conduct.astro and URL /code-of-conduct/; earlier workshop-specific URL redirects via astro.config.mjs. Workshop Getting here, Search and sitemap use the new route. Reporting conduct@resi.org; ending link /events. No homepage/global-nav/footer policy link. Unpublished4515preview; details in workshop Program/arrival/conduct brief.


November25 workshop release now PUBLISHED AND LIVE VERIFIED: /workshops/safe-by-design-superintelligence/ includes620px reviewed layout,26entry Program and Getting here; /code-of-conduct/ is the general event policy with conduct@resi.org. Workshop→policy,policy→workshop#directions/Events,Search/sitemap and old-policy redirect are connected. SourcePR386/fd6211a,productionPR387/f450d3e,successfulPages45712583468. Preview-only holds for this scope superseded. Full verification in workshop Program/arrival/conduct brief.


November25 workshop refinement approval: current workshop-only crop overrides are split between workshop-portraits.ts (large talks) and workshop-participant-portraits.ts (square panelists). Yael’s square override inherits image/credit but supplies independent style. Policy link moves from #directions to below #join-us .interest-note; /code-of-conduct/ and its return links unchanged.620pxcolumn,3line full-width subtitle and grouped intro timing are approved; shared event data/Home/Events/People/Search remain unchanged. Publication/live stages in CHANGELOG.


November25 workshop refinements are PUBLISHED AND LIVE VERIFIED: sourcePR389/b9e3d2e,productionPR390/4c59ed2,successfulPages45717222391. The approved current framing/three-line intro/grouped timing/bold lower conduct-link rules above are live. Actual320–1280px and native links/redirect checked; see workshop brief/CHANGELOG for exact evidence.


November27 review routes: `/previews/workshop-portraits/` and `/previews/workshop-integrated-program/`, driven by `src/components/WorkshopLayoutPreview.astro`, are deliberately isolated layout alternatives for the December4workshop. Both use current event/program/portrait data and `Base noindex`, with no incoming navigation/Search/sitemap entries. They do not replace the canonical detail page. See briefs/workshop-layout-options-2026-11-27.md for publication status.


November27 compact workshop review option: `/previews/workshop-compact-program/` is owned by `src/pages/previews/workshop-compact-program.astro`, `WorkshopLayoutPreview.astro` compact mode and `WorkshopScheduledPerson.astro`. All participants use uniform square portraits; single-speaker/host entries keep names beside them, while panelists and spotlight researchers form one left-aligned row with names underneath. Gaps shrink with width; all squares share a responsive size governed by the five-person row. Shares canonical event/program data and approved portraits; noindex, no incoming site links and absent from Search/sitemap. Separate from the canonical page and the existing roster/integrated alternatives; see the workshop layout-options brief for current release evidence.


November27 canonical workshop adoption: `src/pages/workshops/safe-by-design-superintelligence.astro` renders `WorkshopLayoutPreview.astro` in integrated mode with `preview={false}`. Despite the component’s historical filename, it now serves canonical and review variants from one event/program/portrait source. Preview-only metadata is explicitly disabled for canonical, retained for all /previews routes. Canonical and integrated/compact variants omit individual spotlight titles. Legacy #speakers/#program/#hosts aliases preserve bookmarks after integration; #schedule and all timed entry/talk/panel/spotlight IDs remain stable. The compact alternative remains separate; publication evidence is in the layout-options brief.

November27 compact square framing: `src/data/workshop-compact-portraits.ts` owns compact-only overrides and the supplied wider Nickolai asset; exact People portrait/framing is used for Anat. Preserve independent larger/canonical crops and host references. See layout-options brief for publication evidence.

November 27 About navigation: shared page-sections.ts uses How we define success for the success-section link (desktop hover and collapsed/mobile contents). The section itself remains What success will look like at #progress. See CHANGELOG for publication evidence.

December1 registration status: Home shortcut, Home Announcements, Events workshop card, canonical workshop detail and event Search entry all read the canonical event registrationStatus. Current label Registration is closed.; card plumbing is EventEntry/getAnnouncements → WorkshopCallout. Detail/shortcut/Search already carried it; December1 follow-up adds the missing shared-card label. Broader Events preview must retain this when integrating current source. Release evidence: CHANGELOG.

December1 follow-up: workshop announcement metadata now omits Save the date; upcoming shared Home/Events cards put Registration is closed. directly beneath Learn more. Other event/shortcut/detail copy remains unchanged.

### Stego game workshop link

Miranda Christ’s slide QR encodes https://resi.org/stego-game. The route redirects immediately to Miranda’s game. To update its destination, edit `gameUrl` in `src/pages/stego-game.astro`.
