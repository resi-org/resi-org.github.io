# Equal card-corner disclosure placement — December7 preview

## Current revision2 — stationary on expansion

Rachel clarified that the symbol stays at its collapsed position when expanded. Equal bottom/right insets apply to the closed card; expanded text opens below a stationary plus/dots control. This supersedes the initial expanded-bottom anchoring described in the historical implementation/evidence below. Shared offsets now derive from actual card inline/end padding and a stable collapsed-content boundary. Working groups use a stable metadata grid row; Events retains its citation grid. Body clearance precedes expanded content, rather than becoming an empty bottom control row. Default closed geometry, alignment rails, marks/motion/hints, native accessibility and FAQ/filter exceptions are unchanged.

Revision2 check75files/zero diagnostics/build pass. Both Events cards at1280/600/390/320px and all12 groups at1280px plus first/last groups at601/600/390/320px have exactly zero measured x/y control movement through expansion, and exactly equal closed-card bottom/right gaps. Same4460preview/draftPR551; no publication. New evidence: output/proof/stationary-controls.json and revision2 JPEGs. The following initial trial remains historical evidence only where it conflicts with this correction.

Rachel requires explanatory plus/dots inside cards to sit equally from the bottom and right edges, driven by the card bounds rather than text. Nearby unboxed controls should share the same horizontal rail unless that produces an awkward layout. FAQ remains inline by its question under the permitted exception.

## Implementation

- Shared geometry in `src/styles/disclosures.css`:12px visible inner-edge gap,33px hit target and derived target offset/clearance. Card's native border adds the same small amount to both outer-edge gaps. Mark11px, stroke1.1px, dot3px, motion, hints and no-minus behavior remain unchanged.
- Working-group `.disclosure-card` and automatic Events upcoming seminar/reading-group wrappers anchor summaries to the whole card. Expanded bodies reserve a bottom control row; the mark remains in the card corner. Intermediary metadata wrappers no longer own card positioning. Shared WorkshopCallout also applies the card modifier to its past-card explanatory control, preparing future eligible past community cards; none is currently rendered through that fallback on Events.
- Events archive and Research paper rows derive right offsets from the same rail and their12px/6px responsive row padding. Their existing vertical citation alignment remains. FAQ stays inline/click-only/no hint. People’s24 publication disclosures retain carets and have no plus controls.

## Scope and state

Isolated source `output/resi-disclosure-corners-dec7`, branch `codex/disclosure-corners-dec7`, from continuing source41d7f94 and production0c8467d. Original dirty checkout, other previews, unmerged75ms navigation trial and unrelatedPR150 are preserved. Review http://127.0.0.1:4460/events/#upcoming-seminars and /research/#working. No publication requested/performed; do not publish old preview builds or merge source into production.

## Verification

Astro check75files/zero diagnostics, build,19 existing announcement tests and whitespace check pass. Reviewed all54 active explanatory controls:19Events,28Research and7FAQ. All Events controls open/close via native summaries; all Research controls open/close by keyboard with focus retained; all seven FAQs toggle. No forms submitted. Full Events/Research main text equals the ordinary-live baseline. No font, color, link, content, metadata or event-state changes.

Events at1440/1280/768/601/600/525/390/320px: no overflow; both card types have equal bottom/right gaps, whether closed or open. Research at1280/768/601/600/390/320px: all12 cards have exactly equal measured gaps, papers share the right-column rail within0.25px hairline rounding, and no overflow. Opening every Research card at320px retains at least9px clearance between the final paragraph and the control target. An open desktop card preserves independent-column placement with no overlaps. Light/dark phone and desktop/phone screenshots reviewed. Native semantics,33px targets and unique accessible labels remain; physical-device/spoken-screen-reader testing was not performed. Future fallback WorkshopCallout was updated in source but is not present in the current Events rendering.

Evidence in isolated `output/proof/`: checks.json, events-desktop.jpg, events-phone.jpg, events-phone-dark.jpg, research-desktop.jpg, research-phone.jpg. Viewport reset; local server retained for Rachel. The previous disconnected :4416 preview is obsolete and was not used as implementation source.

Draft source PR551 / initial applicationc7f2f50. During review, source advanced through c6b05af and productionb6d2795 with the new Past events multi-select filter, full-width seminar access note and reading-group button label. Merged those approved updates without discarding any changes and rebuilt/rechecked (75files, zero diagnostics). Current preview main text equals the new ordinary-live Events baseline. Repeated1440–320px geometry checks preserve equal card insets and the common rail; at1280/768/601/600/525/390/320px the wider note never intersects the corner hit target. At320px the Workshop filter leaves one workshop row with the correct rail; Clear restores the list. Filter's label-adjacent navigation plus remains its own cue, outside the explanatory-control rule. Latest evidence: latest-events-checks.json and refreshed Events screenshots. PR remains draft; no source merge or production release for this work.
