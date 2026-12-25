# Project Index

For current professional evidence, see the [contribution inventory](professional-evidence/contributions.md), [public résumé](resume.md), and [The Silent Failure Problem](https://dev.to/atomicdjt/the-silent-failure-problem-why-passing-tests-is-not-proof-of-correctness-3jif). The portfolio hub also includes the [Home Assistant case study](https://ai-project-portfolio-portfolio-hub.vercel.app/case-studies#home-assistant).

This index records public names, source authority, implementation status, Vercel deployment status, and the best reason to review each project. It avoids applying one universal ranking across employer, technical, research, and buyer audiences.

## Status and Authority Legend

- **Live on Vercel** — a production Vercel alias is recorded and the deployed application identity has been checked.
- **Portfolio workspace** — runnable source is present under `apps/` in this repository.
- **Separate authoritative repository** — current product development and release evidence are maintained in another repository.
- **Local-only** — runnable source is present, but the architecture requires additional backend or Vercel Functions work.
- **Documentation-first** — case study or specification exists without a maintained runnable workspace.
- **Commercial / Acquisition asset** — packaged for sale, licensing, or transfer; does not imply verified traction.

## Core Technical Flagships

| Public name | Evidence surface | Repository authority | Boundary |
| --- | --- | --- | --- |
| [Validation Ledger](https://validation-ledger.vercel.app/) | Production application and source | [Separate authoritative repository](https://github.com/atomicdjt/validation-ledger) | Internal validation and qualified practitioner evaluation; no adoption or endorsement claim. |
| [Trajectory Fidelity Bridge](https://pypi.org/project/atomicdjt-trajectory-fidelity-bridge/) | Published package and source | [Separate authoritative repository](https://github.com/atomicdjt/trajectory-fidelity-bridge) | Historical projection and interoperability reference; no native session rehydration claim. [PyPI migration guide](https://github.com/atomicdjt/trajectory-fidelity-bridge/blob/main/docs/PYPI_MIGRATION.md). |
| [BuildWorld AI](https://buildworld-ai-v01-improvements.vercel.app/) | Vercel application and source | [Separate authoritative repository](https://github.com/atomicdjt/buildworld-ai) | Deterministic heuristic simulation; not scientific or real-world prediction. |
| [WeaveStudio](https://weavestudio-nine.vercel.app/) | Canonical product and acquisition overview | [Separate authoritative repository](https://github.com/atomicdjt/weavestudio) | Acquisition-ready packaging; no customer, revenue, or completed-acquisition claim. |

These four are the core technical review sequence. Employer/operations and buyer paths below are intentionally audience-specific.

## Additional Scientific Software

**[Cosmic Atlas Scientific](https://github.com/atomicdjt/cosmic-atlas-scientific)** is maintained in its own authoritative repository. Main contains the merged v6 scientific workspace for offline JPL Horizons/DE441 states, numerical propagation, bounded Lambert transfer exploration, and local HEALPix catalogs. The [frozen v5.1.0 package](https://github.com/atomicdjt/cosmic-atlas-scientific/releases/latest) remains the latest formal release. Scientific models, interpolation validation, imported catalogs, and approximate observer pointing have distinct limits documented in that repository.

For work outside this monorepo, including Aether Browser, ACDL, RMA Relay, and the finite automata research note, see the [current work and evidence index](https://github.com/atomicdjt/atomicdjt/blob/main/docs/CURRENT_WORK.md). Those local-development summaries do not imply public releases.

## Employer-Facing Applications

| Public name | Deployment status | Repository authority | Best evidence |
| --- | --- | --- | --- |
| [Portfolio Hub](https://ai-project-portfolio-portfolio-hub.vercel.app/) | Live on Vercel | `apps/portfolio-hub` | Employer-first navigation, project filtering, evidence routes, demos, and case studies. |
| [BuildWorld AI](https://buildworld-ai-v01-improvements.vercel.app/) | Live on Vercel | [Separate authoritative repository, `main`](https://github.com/atomicdjt/buildworld-ai) | Graph simulation, deterministic engines, cascade analysis, multi-seed reproducibility, SSI scoring, variants, local persistence, reports, tests, and architecture documentation. |
| [RedactReady Pro](https://ai-project-portfolio-redactready-pr.vercel.app/) | Live on Vercel | `apps/redactready-pro-hri-os` | Local-first document intelligence, sensitive-information detection, HRI scoring, evidence mapping, redaction, reports, tests, and responsible-use boundaries. |
| [ProcessHarbor](https://ai-project-portfolio-opspilot-ai-op.vercel.app/) | Live on Vercel — deterministic static workflow | `apps/opspilot-ai-operations-toolkit` | SOP, onboarding, knowledge-base, gap-report, versioning, validation, export, and technical-operations workflow evidence. Reference server endpoints remain documented extension work. |
| [ScamShield AI](https://ai-project-portfolio-scamshield-ai.vercel.app/) | Live on Vercel | `apps/scamshield-ai` | Explainable local risk review, evidence organization, safer next steps, official reporting resources, accessibility, tests, and PDF export. |
| [RedactReady](https://ai-project-portfolio-redactready-lo.vercel.app/) | Live on Vercel | `apps/redactready-local` | PDF/image/text/CSV review, detector confirmation, manual redaction, flattened output, and verification-oriented workflow design. |
| [LayerForge Studio](https://ai-project-portfolio-layerforge-stu.vercel.app/) | Live on Vercel | `apps/layerforge-studio` | Canvas rendering, layered raster state, tools, filters, history commands, IndexedDB persistence, and export. |
| [FocusForge](https://ai-project-portfolio-focusforge.vercel.app/) | Live on Vercel | `apps/focusforge` | Stateful product loop, local persistence, game-rule testing, responsive UI, and static Vercel deployment. |
| [VariantVision Pro](https://ai-project-portfolio-variantvision.vercel.app/) | Live on Vercel | `apps/variantvision-pro` | Educational bioinformatics evidence review, source provenance, comparison tools, scoring, and non-diagnostic reporting. |
| [Astra](../projects/astra/CASE_STUDY.md) | Local-only | `apps/astra` | React/Express AI workspace, model configuration, visible key states, Markdown rendering, streaming workflow, and transcript export. Requires an explicit Vercel Functions or backend design. |
| [Nexus Play](../projects/nexus-play/CASE_STUDY.md) | Local-only | `apps/nexus-play` | Storefront, cart, wishlist, simulated checkout, owned-library state, install-queue concepts, and product-state modeling. Requires an explicit Vercel backend design. |

## Products and Acquisition Assets

| Product | Status | Repository authority | Vercel surface | Best evidence |
| --- | --- | --- | --- | --- |
| [WeaveStudio](https://github.com/atomicdjt/weavestudio) | Acquisition-ready asset | Separate authoritative repository, `main`; `master` compatibility only | [Canonical demo](https://weavestudio-nine.vercel.app/) · [Acquisition overview](https://weavestudio-nine.vercel.app/acquire) | Consolidated default branch, local-first visual workflow canvas, undo/redo, data portability, exports, browser and unit validation, buyer transfer materials, and consent-gated OpenAI/Gemini assistance. |
| QuoteForge Local | Shipped commercial package | Private separate repository, `main` | [Demo](https://quoteforge-local.vercel.app/) · [Product page](https://payhip.com/b/24De9) | Ten templates, typed quote engine, local demo leads, CSV export, branding, embed and WordPress paths, licensing, buyer docs, QA, and release packaging. |

No customer, revenue, active-user, purchase, or completed-acquisition claim is implied by these status labels.

## Documentation-First and Research Projects

| Project | Status | Category | Best evidence |
| --- | --- | --- | --- |
| [AI Knowledge Operations Toolkit](../projects/ai-knowledge-operations-toolkit/CASE_STUDY.md) | Concept / product specification | Operations AI | Strong employer relevance for support operations, documentation, enablement, training, and knowledge management. |
| [Amino Acid Research Workbench](../projects/amino-acid-research-workbench/CASE_STUDY.md) | Documentation-first with a legacy preserved demo | Bioinformatics education | Explainable scientific workflow and responsible educational framing; the Vercel surface is a historical static artifact, not active production. |
| [Ecology of Consciousness](../projects/ecology-of-consciousness/CASE_STUDY.md) | Research framework | Digital cognitive environments | Original interdisciplinary model, structured audit concepts, and research-synthesis evidence. |
| [IHOS](../projects/ihos-integrated-human-operating-system/CASE_STUDY.md) | Research and self-governance framework | Non-clinical personal systems | Systems thinking, practical structure, ethics boundaries, and workbook/facilitation potential. |
| [FrameEcho](../projects/frameecho/CASE_STUDY.md) | Technical product concept | Duplicate-video discovery | Clear utility, algorithmic framing, file-system workflow design, and product requirements. |

## Supplemental Concepts

| Project | Current status | Repository interpretation |
| --- | --- | --- |
| Amino Acid Research Workbench | [Legacy preserved Vercel deployment](https://ai-project-portfolio-amino-workbenc.vercel.app/) | Case study plus preserved static artifact; not an active production application. |
| GardenGrid | [Public Vercel deployment](https://ai-project-portfolio-garden-grid.vercel.app/) | Source-backed in this repository; controlled manual deployment while Vercel Git attachment is pending. |
| HearthLink | [Legacy preserved Vercel deployment](https://ai-project-portfolio-hearthlink.vercel.app/) | Preserved offline/demo static artifact; not an operating multi-peer service or active production application. |

Legacy non-Vercel URLs are not used as current portfolio routes.

## Recommended Review by Audience

- **Employer/operations:** Portfolio Hub → ProcessHarbor → BuildWorld AI → WeaveStudio → verification documentation.
- **Buyer or commercial partner:** WeaveStudio → QuoteForge Local → source-authority and transfer documentation.
- **Technical reviewer:** Validation Ledger → Trajectory Fidelity Bridge → BuildWorld AI → WeaveStudio.
- **Research reviewer:** VariantVision Pro → Amino Acid Workbench → Ecology of Consciousness → IHOS.
- **Deployment reviewer:** [Vercel Deployment Record](VERCEL_DEPLOYMENT.md) → [Deployment and Source-Authority Map](deployment-and-previews.md).

See [Contextual Project Rankings](project-ranking.md) for the reasoning behind the audience-specific review paths.
