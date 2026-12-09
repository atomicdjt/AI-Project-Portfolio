# Maintaining professional evidence

The [evidence registry](../../apps/portfolio-hub/src/professionalEvidence.json) supplies the homepage contribution cards, the [contribution and project inventory](contributions.md), and the marked section of the GitHub profile README. Each source repository owns its technical documentation and validation artifacts. The portfolio case studies interpret those records for readers.

1. Verify the exact upstream record or source repository first. Record the date and method. Use the pull request's merged state and timestamp. Record release credit only when a named release credits the work. Credit review, feedback, and fixture contributions using their own source records.
2. Update or add a stable record. Keep identifiers aligned with their GitHub records. Specify what an experiment or test covered, who performed it if that matters to the claim, and the limitation that affects interpretation. Leave unknown facts unset. Keep confidential projects, unapproved manuscript details, credentials, and private links out of the public repository. A valid schema still requires human review of visibility and wording.
3. From the portfolio root, regenerate the Markdown and, when both worktrees are available, the marked area of the profile README.

   ```text
   node scripts/check-professional-evidence.mjs --write --profile <path-to-profile-README>
   node scripts/check-professional-evidence.mjs --profile <path-to-profile-README>
   npm run verify:release
   ```

   Omit the profile option to update only the portfolio inventory. Keep the marker comments in the profile. Portfolio CI checks the schema and generated inventory. The paired checkout check compares the GitHub profile snapshot to the same inputs without editing it.
4. Review and integrate the portfolio first when the matching profile change links to new portfolio content. After authorized publication, check the public inventory and case study anchors before publishing the matching profile branch.
5. Before each résumé revision, compare its claims with the registry and open the supporting sources. Repeat the review whenever an upstream item changes state, release notes appear, a demo moves, or a case study's conclusion changes. The existing résumé PDF and case-study narratives have editorial content and are reviewed manually.

Keep release, deployment, and evaluation as distinct claims. A publicly reachable demo establishes reachability at the checked date. Deployment provenance requires a source commit and the relevant deployment record. An upstream merge establishes acceptance of that change. An independent evaluation applies to the inspected artifact and the tested scenario.
