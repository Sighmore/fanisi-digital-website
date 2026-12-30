# Deployment status — 30 December 2026

The current Fanisi IT build passes its production build and all 10 checks. Source and the premium redesign are on main. A verified static copy is retained on gh-pages (f0d064d), including CNAME and .nojekyll.

Public domain verification still returns the previous Fanisi Digital site. DNS and HTTPS were retained, with HTTPS enforcement enabled.

GitHub accepted workflow requests but did not assign jobs. The following attempts remained queued with no runner assignment: normal ubuntu-latest build, managed branch Pages build, and a manual workflow with a matching repository-scoped ephemeral runner online. No pending approval or branch restriction was found. Hosted GitHub Status reported Actions and Pages operational. The account-facing UI showed Waiting for a runner to pick up this job, without another error.

Stale runs were cancelled. The normal workflow now cancels superseded runs. Temporary recovery workflows and runner registration were removed; Pages is restored to workflow publishing from main. No hosting provider or DNS change was made.

GitHub scheduling must recover or be investigated by GitHub Support. A fresh standard workflow is queued for the latest main commit. Check the live domain and the run conclusion before claiming publication.
