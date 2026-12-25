export const caseStudies = [
  {
    id: 'project-synapse',
    name: 'Project SYNAPSE',
    title: 'Auditing a synthetic foraging experiment',
    summary: 'Frozen simulation studies with replayable configurations, results and audit tools.',
    sections: [
      ['Question', 'The studies compare a learned goal selector and navigator with engineered reference components in a two-resource simulation.'],
      ['Method', 'The release includes frozen configurations, synthetic inputs, results and an audit tool for episode grids, gate counts, contrasts and crossed-bootstrap intervals.'],
      ['Scope', 'The agent retains engineered spatial memory and route-derived features. Episodes from a trained policy are paired observations, and training seeds are the independent replication unit. The results concern simulations.'],
    ],
    links: [
      ['Source and reproduction guide', 'https://github.com/atomicdjt/project-synapse-research'],
      ['Versioned release', 'https://github.com/atomicdjt/project-synapse-research/releases/tag/v1.0.0'],
    ],
  },
  {
    id: 'allen-peer-history',
    name: 'Allen Neuropixels peer-history preprint',
    title: 'Checking what a predictive gain can establish',
    summary: 'A public preprint with statistical audits, figures and replay materials.',
    sections: [
      ['Question', 'The analysis examines whether conditional peer-history gains identify local recurrence in visual cortex recordings.'],
      ['Evidence', 'The release includes the manuscript, statistical audit, verification report, literature and data-terms review, and a synthetic replay snapshot.'],
      ['Scope', 'The empirical analysis covers five selected animals. Full empirical replay requires separately obtained recordings and frozen metadata. The preprint has not been peer reviewed or accepted by a journal, and the analysis does not establish a causal mechanism.'],
    ],
    links: [
      ['Manuscript and verification materials', 'https://github.com/atomicdjt/allen-neuropixels-peer-history'],
      ['Versioned preprint release', 'https://github.com/atomicdjt/allen-neuropixels-peer-history/releases/tag/v0.1.0'],
    ],
  },
  {
    id: 'dynamos-audit',
    name: 'DYNAMOS / SRMTH numerical audit',
    title: 'Separating a numerical reconstruction from its source',
    summary: 'A technical note, structural probe and fixed-seed Kepler comparison.',
    sections: [
      ['Question', 'The note examines selected benchmark ratios and the symplecticity and reversibility of an adaptive step in a smooth two-body example.'],
      ['Method', 'A separate reconstruction and fixed-step control support the structural probe. The fixed-seed comparison includes SciPy DOP853 and REBOUND IAS15.'],
      ['Scope', 'The original supplied snapshot is excluded because redistribution rights were not established. The reconstruction was informed by the source, does not fully replay it, and has not undergone independent peer review.'],
    ],
    links: [
      ['Technical note and claim ledger', 'https://github.com/atomicdjt/dynamos-srmth-audit'],
      ['Versioned release', 'https://github.com/atomicdjt/dynamos-srmth-audit/releases/tag/v1.0.0'],
    ],
  },
  {
    id: 'autonomous-computational-discovery-lab',
    name: 'Autonomous Computational Discovery Lab',
    title: 'Recording bounded scientific computations for replay',
    summary: 'A local scientific-computing workbench with a SQLite job ledger and replay bundles.',
    sections: [
      ['Implementation', 'The workbench records typed requests, source snapshots, stage attempts, checks and outcome records for supported computational methods. A local CLI and loopback UI use the same execution service.'],
      ['Verification', 'Accepted outcomes include inputs, environment, logs, data, plots, provenance and a typed replay request in a verified bundle.'],
      ['Scope', 'The workbench runs calculations under declared models. Passing numerical checks does not establish experimental accuracy or wet-lab confirmation. The prototype is local-only.'],
    ],
    links: [
      ['Source and scope', 'https://github.com/atomicdjt/autonomous-computational-discovery-lab'],
      ['Implementation matrix', 'https://github.com/atomicdjt/autonomous-computational-discovery-lab/blob/main/docs/FEATURE_IMPLEMENTATION_MATRIX.md'],
    ],
  },
  {
    id: 'home-assistant',
    name: 'Home Assistant',
    title: 'Making keyboard picker state understandable',
    summary: 'Two merged accessibility changes cover focus, accessible names and device announcements.',
    sections: [
      ['Problem', 'The generic picker keeps focus in its search field while arrow keys move the highlighted option. The original behavior left keyboard users without a clear announcement of the active row or the field name.'],
      ['Implementation', 'The first change reused the existing status region for highlighted options, named the search field and restored focus after selection. The follow-up passed integration names into device announcements so otherwise similar rows could be distinguished.'],
      ['Validation', 'The first PR documents NVDA and Chrome reproduction. The follow-up reports five automation-editor Chromium tests, 30 focused unit tests, TypeScript and targeted lint checks. Chromium verified live-region text and keyboard interaction for the follow-up.'],
      ['Outcome and scope', 'Both PRs merged in December 2026. The follow-up did not test screen-reader speech. The evidence covers the specified picker behavior and test configurations.'],
    ],
    links: [
      ['Merged picker accessibility PR', 'https://github.com/home-assistant/frontend/pull/55484'],
      ['Merged integration-name follow-up', 'https://github.com/home-assistant/frontend/pull/57204'],
    ],
  },
  {
    id: 'silent-failure',
    name: 'The Silent Failure Problem',
    title: 'Testing semantic boundaries in computational systems',
    summary: 'A technical article connects signed zero, exact SQL partition boundaries and sparse representations.',
    sections: [
      ['Problem', 'An execution can succeed while a transformation violates a property required by a later component. Equality under a SQL predicate, for example, need not imply equivalence under a physical sort comparator.'],
      ['Approach', 'The article uses DataFusion, Dask and a proposed scikit-learn enhancement to motivate explicit invariants, differential checks, metamorphic relations and property-based tests.'],
      ['Evidence', 'The article links the proposed changes and provides simplified Python examples. It distinguishes fork CI from upstream acceptance and explains the SQL partition endpoint rules.'],
      ['Scope', 'The examples illustrate verification techniques. The three upstream proposals were open at the December 25 review, and local test results do not establish upstream acceptance or full production validation.'],
    ],
    links: [
      ['Read on DEV', 'https://dev.to/atomicdjt/the-silent-failure-problem-why-passing-tests-is-not-proof-of-correctness-3jif'],
      ['Canonical Substack article', 'https://davidturnerwrites.substack.com/p/the-silent-failure-problem-why-passing'],
      ['DataFusion proposal', 'https://github.com/apache/datafusion/pull/28233'],
      ['Dask proposal', 'https://github.com/dask/dask/pull/12742'],
      ['scikit-learn proposal', 'https://github.com/scikit-learn/scikit-learn/pull/35380'],
    ],
  },
  {
    id: 'resonance',
    name: 'Project Resonance',
    title: 'An editable guitar performance, from one note to the final mix',
    summary: 'Listen to Outro V6.5 and see one targeted guitar edit rendered from OpenDaw.',
    media: {
      audio: '/resonance/outro-v6.5.mp3',
      video: '/resonance/held-d-walkthrough.mp4',
      poster: '/resonance/held-d-poster.jpg',
      captions: '/resonance/held-d-en.vtt',
    },
    sections: [
      ['The edit', 'At 0:39.596, I asked for a shorter sustain, irregular vibrato and a natural decay on the held D. The note went from 1.44 to 1.26 seconds. The V6.2 and V6.4 auditions isolate that change. Outro V6.5 carries the same lead into the final mix.'],
      ['How it works', 'OpenDaw stores 134 editable lead notes with expression data. GPT developed the sample-based guitar renderer and DAW integration under my direction. The native session plays the rendered lead and six backing stems. The final mastering pass runs offline.'],
      ['Verification', 'OpenDaw saved, reopened and exported the 53-second stereo session. The walkthrough plays a fresh export through the V6.5 master chain. The same gain is used for both listening excerpts.'],
    ],
    links: [
      ['Single-note check', '/resonance/held-D-v64.json'],
      ['OpenDaw render check', '/resonance/native-v65.json'],
      ['Mix measurements', '/resonance/mix-v65.json'],
      ['Download the complete project bundle', '/resonance/project-resonance-bundle.zip'],
      ['Source notes on GitHub', 'https://github.com/atomicdjt/AI-Project-Portfolio/tree/main/docs/resonance'],
    ],
  },
  {
    id: 'lancedb',
    name: 'LanceDB',
    title: 'Shipping a native wheel for free-threaded Python',
    summary: 'Cross-platform release engineering for a Rust-backed Python package.',
    sections: [
      ['Problem', 'Free-threaded CPython 3.15 needs a native extension with the matching ABI tag. The regular Python build still needed its stable-ABI wheel. A single build profile would have blurred that distinction and risked tagging or shipping the wrong wheel.'],
      ['Implementation', 'I authored the upstream change that added a separate free-threaded build profile, wired it into the release matrix, and added wheel-tag and metadata validation. During review I updated failure reporting, made the Windows import test select the expected ABI from the interpreter, and reused the regular Linux ARM64 job’s swap setup. The free-threaded Linux jobs could then report their outcomes independently.'],
      ['Validation', 'The final hosted release-wheel dry run succeeded. The PR records passing build, ABI, and metadata checks for Linux x86-64, Linux ARM64, macOS ARM64, and Windows x64 on the reviewed head. Earlier Windows x64 runtime testing on an installed wheel covered GIL state and concurrent database operations. That runtime check was specific to the tested Windows build.'],
      ['Outcome and scope', 'A maintainer merged PR #4961 on November 30, 2026. The December 1 v0.43.0-beta.0 release notes credit the contribution. The dry run skipped publication and artifact upload, so it did not establish independent inspection of those binaries or verify package availability on every index.'],
    ],
    links: [
      ['Merged PR and review', 'https://github.com/lancedb/lancedb/pull/4961'],
      ['Hosted release-wheel dry run', 'https://github.com/lancedb/lancedb/actions/runs/45604732052'],
      ['LanceDB beta release notes', 'https://github.com/lancedb/lancedb/releases/tag/v0.43.0-beta.0'],
    ],
  },
  {
    id: 'openclaw',
    name: 'OpenClaw',
    title: 'Freeing scheduler capacity held by completed work',
    summary: 'A focused fix for a persisted-state edge case in Workboard dispatch.',
    sections: [
      ['Problem', 'A completed Workboard card could retain a historical execution marked running. The scheduler counted that execution against live owner capacity and could leave eligible work queued on another board.'],
      ['Implementation', 'I changed the shared SQL predicate used by dispatch selection and atomic SQLite admission. It excludes completed cards before counting active claims or running executions. Keeping the fix at the shared predicate preserves active-task capacity rules and leaves the historical execution record available for inspection.'],
      ['Validation', 'The focused regression exercises terminal and nonterminal cards through the SQLite persistence path. An upstream maintainer independently compared the base and candidate in isolated Gateway builds using synthetic legacy records and a deterministic local provider. In two repetitions, the base started no affected workers and the candidate started and completed one. The maintainer also reported 56 focused tests passing.'],
      ['Outcome and scope', 'The maintainer merged PR #187880 on October 29, 2026. The comparison establishes behavior for the reproduced scheduling failure. Fleet-wide throughput and production adoption were outside the exercise.'],
    ],
    links: [
      ['Merged PR and patch', 'https://github.com/openclaw/openclaw/pull/187880'],
      ['Maintainer integration comparison', 'https://github.com/openclaw/openclaw/pull/187880#issuecomment-6508868833'],
      ['Full engineering notes', 'https://github.com/atomicdjt/atomicdjt/blob/main/writing/openclaw-workboard-owner-capacity-case-study.md'],
    ],
  },
  {
    id: 'trajectory-fidelity-bridge',
    name: 'Trajectory Fidelity Bridge',
    title: 'Making coding-agent history portable and inspectable',
    summary: 'A published Python CLI with explicit records of what survives conversion.',
    sections: [
      ['Problem', 'Agent transcripts use provider-specific event formats. A prose summary can omit tool arguments, results, uncertainty, and ordering that matter when engineers compare or review agent runs.'],
      ['Implementation', 'I built a Python CLI that normalizes supported Claude Code and Codex records to ATIF v1.7. It validates the output structure, emits fidelity and loss information alongside the trajectory, and applies heuristic redaction. A derived Antigravity log mapping has its own compatibility limits.'],
      ['Validation', 'The repository includes synthetic transcripts, runnable quick-start commands, and focused tests for schema, conversion, and fidelity behavior. A reviewer can compare the selected input events, exported trajectory, and fidelity report. The public package and compatibility matrix document the supported inputs.'],
      ['Outcome and scope', 'The CLI is published on PyPI and licensed under MIT. Portability here means structured, inspectable history. Native session restoration and complete lossless translation across every provider are outside the documented scope. Review synthetic data first and inspect exports before sharing sensitive transcripts.'],
    ],
    links: [
      ['Portfolio project and review paths', '/projects/agent-session-bridge'],
      ['Source and runnable quick start', 'https://github.com/atomicdjt/trajectory-fidelity-bridge#readme'],
      ['Compatibility and known loss', 'https://github.com/atomicdjt/trajectory-fidelity-bridge/blob/main/docs/COMPATIBILITY.md'],
      ['PyPI package', 'https://pypi.org/project/atomicdjt-trajectory-fidelity-bridge/'],
    ],
  },
  {
    id: 'validation-ledger',
    name: 'Validation Ledger',
    title: 'Tracing product decisions back to their evidence',
    summary: 'An evidence-to-decision workflow with counterevidence and revision checks.',
    sections: [
      ['Problem', 'When a decision is summarized in a document or ticket, its original sources, contradictory evidence, and rationale can be difficult to reconstruct. Reviewers need to be able to challenge the decision from the underlying record.'],
      ['Implementation', 'I built a browser-local workspace linking source excerpts to evidence, claims, counterevidence, and decisions. Decision records capture alternatives and constraints. Revision-integrity and import checks help identify inconsistent evidence or backup records before they become part of the working state.'],
      ['Validation', 'The reviewer quick start provides sample data and verification steps. Open a recorded decision, trace a claim back to the source, inspect the counterevidence, and use the documented backup and integrity checks to inspect the workflow. The scoring model and architecture are available for source review.'],
      ['Outcome and scope', 'The public demo and MIT-licensed source support self-directed review. The product’s scores help organize review. They do not establish that a claim is true, and browser-local storage requires an explicit backup and retention practice.'],
    ],
    links: [
      ['Portfolio project and demo links', '/projects/validation-ledger'],
      ['Reviewer quick start', 'https://github.com/atomicdjt/validation-ledger/blob/main/docs/REVIEWER_QUICKSTART.md'],
      ['Architecture', 'https://github.com/atomicdjt/validation-ledger/blob/main/docs/ARCHITECTURE.md'],
    ],
  },
  {
    id: 'crewai-stripe-recovery-fixture',
    name: 'CrewAI Stripe Recovery Fixture',
    title: 'Recovering after an ambiguous provider response',
    summary: 'A fault-injected test fixture for idempotency and conservative retry decisions.',
    sections: [
      ['Problem', 'A provider can accept a request before a client times out. Treating a timeout as proof that nothing happened can lead to duplicate effects. A recovery worker also needs to distinguish correlated observations from unrelated provider records.'],
      ['Implementation', 'I built a Python and SQLite journal that binds a stable operation ID to a request payload, records dispatch before calling a provider, and reuses the original idempotency key within a bounded window. Recovery preserves uncertain outcomes and checks that a returned provider resource correlates with the operation before accepting it.'],
      ['Validation', 'The default tests use a local provider double and fault injection rather than live credentials. Review paths cover accepted-but-unobserved responses, concurrent recovery workers, reuse of the original request identity, and uncertainty after the retention window. The fixture includes commands and source for reproducing these cases.'],
      ['Outcome and scope', 'The reference accompanies a public CrewAI discussion. It demonstrates behavior under the fixture’s assumptions. Provider-wide exactly-once guarantees, live charging, and payment completion are outside the default test scope. Creating an unconfirmed PaymentIntent represents resource creation only.'],
    ],
    links: [
      ['Fixture and test commands', 'https://github.com/atomicdjt/crewai-stripe-recovery-fixture'],
      ['Upstream discussion', 'https://github.com/crewAIInc/crewAI/issues/6414'],
      ['Related engineering proof notes', 'https://github.com/atomicdjt/atomicdjt/blob/main/writing/engineering-proof-cases.md'],
    ],
  },
  {
    id: 'verovo',
    name: 'Verovo (formerly AgentMeasure)',
    title: 'Keeping provider observations separate from inference',
    summary: 'External review and a synthetic conformance fixture for agent telemetry.',
    sections: [
      ['Problem', 'A provider can report a count even when a client trace cannot identify the exact records behind it. Treating the count as evidence of what the model consumed overstates what the trace can establish.'],
      ['Engineering approach', 'I contributed external reviewer input on the provider-inference boundary and supplied a synthetic fixture. The fixture gives a provider-reported count two plausible source records: a measured counter and a replayed cache record. A reviewer can inspect the count while leaving the aggregation source unresolved.'],
      ['Verification', 'The upstream rationale names my reviewer contribution. The fixture README attributes the synthetic input and gives readers the expected evidence boundary to inspect.'],
      ['Outcome and scope', 'The incorporated work covers this inference boundary and fixture. The case supports a narrow conformance exercise under synthetic ambiguity. Claims about model behavior require separate provider evidence.'],
    ],
    links: [
      ['Upstream design rationale and reviewer attribution', 'https://github.com/roy-tong/Verovo/blob/main/design-rationale/DR-005-evidence-calibrated-consumption-claims.md'],
      ['Attributed conformance fixture', 'https://github.com/roy-tong/Verovo/tree/main/conformance/evidence/inference-boundary-aggregation-replay'],
    ],
  },
];

export const caseStudiesRoute = '/case-studies';
export const caseStudiesTitle = 'Engineering Case Studies | David Turner';
export const caseStudiesDescription = 'Engineering case studies on wheel releases, scheduling, trace interoperability, evidence review, safe retries, and limits of provider telemetry.';
