# RESI website publication

The current website is https://resi.org/. This branch contains generated GitHub Pages output.

Edit `website-source/` on `codex/default-size-90-source`, beginning with that branch’s `AGENTS.md` and `website-source/docs/website/START-HERE.md`. Never merge the source branch into main.

Publish only reviewed build output and current independent endpoints. Before release, build from current source and run `npm run check:publication -- /absolute/publication-checkout` from `website-source/`. The publication inventory must match the current build.

Retired `/test/` and `/site/` content, old exports, source files and review alternatives must not be hosted. They are not compatibility pages and must not be restored. Existing aliases may forward to current canonical content. Keep `CNAME`, `.nojekyll` and current operational endpoints intact.

Rachel’s November 28 removal instruction supersedes the older launch instructions that retained legacy exports. Source history is separate from the public website.
