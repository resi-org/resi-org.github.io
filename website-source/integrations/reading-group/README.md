# Reading-group schedule sync

The published reading-group page is the editorial source. Its session anchors,
titles, displayed dates and discussion leader lines feed the validated snapshot
used by Events and Search. The group can continue editing its own page. A
missing old entry or an incompatible page fails the sync and preserves the
last published snapshot. Review intentional removals before accepting a new
baseline.

## Activation

1. Merge the reviewed source changes. Copy `sync-workflow.yml` to
   `.github/workflows/reading-group-sync.yml` on production main through a
   scoped PR. Keep `READING_GROUP_AUTO_PUBLISH` unset for the first manual
   workflow run. The build, output scope check and publication inventory should
   all pass. The scheduled workflow also runs as a backup for late or missed
   notifications and date rollover.
2. In the RESI production repository store a dedicated publication credential
   as the Actions secret `READING_GROUP_PUBLISH_TOKEN`. The credential must be
   allowed to push review branches and create/merge PRs into the two existing
   RESI branches. A fine-grained token issued for only
   `resi-org/resi-org.github.io` needs Contents and Pull requests read/write.
   A dedicated GitHub App installation token can serve the same purpose with
   a token-minting workflow step. The default Actions token does not trigger
   the existing branch-driven Pages deployment. After reviewing the allowed
   scope, set the Actions variable `READING_GROUP_AUTO_PUBLISH` to `true`.
3. Deploy `wrangler.toml` as a dedicated worker in the authorized RESI
   Cloudflare account. Configure `WEBHOOK_SECRET` with an independently generated
   random secret, and `DISPATCH_TOKEN` with a separate fine-grained credential
   limited to Actions read/write on the RESI production repository. Enter the
   credentials in the platform secret settings. For expiring credentials record
   the rotation dates in the organization’s credential manager.
4. In the reading-group repository, create an active webhook at the Worker's
   HTTPS hostname plus `/reading-group`. Select JSON, SSL verification and only
   Deployment statuses, and use the same webhook secret. Check that GitHub's
   signed ping succeeds. Test a known success delivery, then check the RESI
   workflow log and verify the corresponding live pages. Keep the periodic
   backup active. A GitHub delivery marked successful records dispatch
   acceptance. The workflow separately verifies the deployed Events and Search.

To pause publication, set `READING_GROUP_AUTO_PUBLISH` to `false`. Deactivate
the reading-group webhook if the receiver must be taken out of service. Source
and production can be reverted through the existing scoped release workflow.

Local receiver cases run with
`node --test website-source/integrations/reading-group/receiver.test.mjs`
from the source repository root.
