# GitHub profile synchronization

The [live profile](https://github.com/atomicdjt/atomicdjt) is the source of truth for the profile README. This directory contains a generated portfolio mirror. Its relative image and writing links are expanded to the public profile repository so they work when viewed here.

## Refresh the mirror

From the portfolio repository, with the profile repository checked out alongside it, run

```bash
node scripts/sync-profile-mirror.mjs --profile ../atomicdjt/README.md --write
node scripts/sync-profile-mirror.mjs --profile ../atomicdjt/README.md
```

Review the diff and submit the mirror with the portfolio changes. Update the profile repository separately through its normal review checks. The [contribution evidence checker](../../scripts/check-professional-evidence.mjs) can check or update the generated evidence block in the live profile checkout.

## Account settings checked December 25, 2026

- Display name: David Turner
- Website: https://ai-project-portfolio-portfolio-hub.vercel.app/
- Bio: Applied AI and software reliability | Open-source contributor | Python, TypeScript and agent tooling
- Profile repository topics: `applied-ai`, `github-profile`, `portfolio`, `readme`, `technical-operations`
- Pinned repositories at the time of review: trajectory-fidelity-bridge, validation-ledger, weavestudio, crewai-stripe-recovery-fixture, buildworld-ai, and AI-Project-Portfolio.

Profile pins and account settings are managed in GitHub. Review them when the flagship projects or public positioning change.
