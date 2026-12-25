import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Code2,
  FileText,
  Layers3,
  Network,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { trackCtaClicked, trackDemoStarted, trackGithubClicked, trackProjectViewed } from './analytics.js';

import { caseStudies, caseStudiesRoute } from './caseStudies.js';
import { featuredContributions } from './professionalEvidence.js';

const profile = 'https://github.com/atomicdjt';
const linkedIn = 'https://www.linkedin.com/in/david-turner-6052491a2';
const contact = 'mailto:davidelsey9513@gmail.com';
const repoBase = 'https://github.com/atomicdjt/AI-Project-Portfolio';
const imagePath = (fileName) => `/images/${fileName}`;

const projects = [
  {
    name: 'validation-ledger',
    publicName: 'Validation Ledger',
    audience: 'Technical',
    status: 'Live',
    repositoryAuthority: 'Separate authoritative repository',
    category: 'Evidence-to-decision workflow',
    demo: 'https://validation-ledger.vercel.app/',
    source: 'https://github.com/atomicdjt/validation-ledger',
    caseStudy: '/projects/validation-ledger',
    image: imagePath('validation-ledger-dashboard.jpg'),
    imageAlt: 'Validation Ledger dashboard with evidence and decision summaries',
    stack: ['React', 'TypeScript', 'Dexie', 'IndexedDB', 'Vercel'],
    summary: 'Local-first workspace for tracing source evidence through explicit hypotheses and decisions while keeping counterevidence and decision history inspectable.',
    evidence: 'The public demo and source show how claims link to evidence and decisions in a browser-local workspace. Practitioner adoption remains under evaluation.',
    review: 'Evidence and ResearchOps workflow',
  },
  {
    name: 'agent-session-bridge',
    publicName: 'Trajectory Fidelity Bridge',
    audience: 'Technical',
    status: 'Published',
    repositoryAuthority: 'Separate authoritative repository',
    category: 'Agent trace interoperability',
    demo: 'https://pypi.org/project/atomicdjt-trajectory-fidelity-bridge/',
    demoLabel: 'PyPI package',
    source: 'https://github.com/atomicdjt/trajectory-fidelity-bridge',
    caseStudy: '/projects/agent-session-bridge',
    image: imagePath('trajectory-fidelity-bridge-header.svg'),
    imageAlt: 'Trajectory Fidelity Bridge banner showing ATIF v1.7, Python 3.11+, and explicit fidelity reporting',
    imageFit: 'contain',
    stack: ['Python', 'ATIF v1.7', 'OpenTelemetry', 'OpenInference'],
    summary: 'Provider-neutral Python reference implementation for normalizing coding-agent session records with explicit fidelity, privacy, and historical-projection boundaries.',
    evidence: 'Published package and public source document ATIF normalization, best-effort secret redaction, fidelity accounting, and the limits of historical observability. It does not claim native session rehydration or original runtime telemetry.',
    review: 'Interoperability and provenance',
  },
  {
    name: 'buildworld-ai',
    publicName: 'BuildWorld AI',
    audience: 'Employer',
    status: 'Live',
    repositoryAuthority: 'Separate authoritative repository',
    category: 'Systems simulation',
    demo: 'https://buildworld-ai-v01-improvements.vercel.app/',
    source: 'https://github.com/atomicdjt/buildworld-ai',
    caseStudy: '/projects/buildworld-ai',
    image: imagePath('buildworld-ai-studio.png'),
    imageAlt: 'BuildWorld AI studio displaying an editable network model',
    stack: ['React', 'TypeScript', 'Simulation', 'Vercel'],
    summary: 'Visual graph-based simulation lab for complex systems, bottlenecks, cascade risk, reproducible experiments, SSI scoring, optimization suggestions, and reports.',
    evidence: 'Repeat a simulation using the recorded model version, seed, and inputs. The source documents graph models, multi-seed analysis, and test coverage.',
    review: 'Technical flagship',
  },
  {
    name: 'redactready-pro-hri-os',
    publicName: 'RedactReady Pro',
    audience: 'Employer',
    status: 'Live',
    repositoryAuthority: 'Portfolio workspace',
    category: 'Privacy intelligence',
    demo: 'https://ai-project-portfolio-redactready-pr.vercel.app/',
    source: `${repoBase}/tree/main/apps/redactready-pro-hri-os`,
    caseStudy: `${repoBase}/blob/main/projects/redactready-pro-hri-os/CASE_STUDY.md`,
    image: imagePath('redactready-pro-dashboard.png'),
    stack: ['React', 'TypeScript', 'Vitest', 'Local-first'],
    summary: 'Reviews document packets locally, detects sensitive information, scores human-risk signals, maps evidence, supports redaction, and exports reports.',
    evidence: 'Strongest privacy and document-intelligence workflow: deterministic analysis, local-first boundaries, polished review UX, tests, and case-study documentation. Live Vercel production route verified.',
    review: 'Privacy flagship',
  },
  {
    name: 'opspilot-ai-operations-toolkit',
    publicName: 'ProcessHarbor',
    audience: 'Employer',
    status: 'Live',
    repositoryAuthority: 'Portfolio workspace',
    category: 'Technical operations',
    demo: 'https://ai-project-portfolio-opspilot-ai-op.vercel.app/',
    source: `${repoBase}/tree/main/apps/opspilot-ai-operations-toolkit`,
    caseStudy: `${repoBase}/blob/main/projects/opspilot-ai-operations-toolkit/CASE_STUDY.md`,
    image: imagePath('opspilot-home.png'),
    stack: ['React', 'TypeScript', 'Zod', 'Functions', 'Vitest'],
    summary: 'Turns rough operational inputs into reviewable SOPs, onboarding checklists, knowledge-base drafts, gap reports, versions, and export bundles.',
    evidence: 'Clearest role fit for technical operations, documentation, enablement, and knowledge management, with validation boundaries and a database-ready path. Live Vercel production route verified.',
    review: 'Best role alignment',
  },
  {
    name: 'scamshield-ai',
    publicName: 'ScamShield AI',
    audience: 'Employer',
    status: 'Live',
    repositoryAuthority: 'Portfolio workspace',
    category: 'Consumer safety',
    demo: 'https://ai-project-portfolio-scamshield-ai.vercel.app/',
    source: `${repoBase}/tree/main/apps/scamshield-ai`,
    caseStudy: `${repoBase}/blob/main/projects/scamshield-ai/CASE_STUDY.md`,
    image: imagePath('scamshield-assessment.png'),
    stack: ['React', 'Vite', 'PDF export', 'Local-first'],
    summary: 'Assesses suspicious messages, organizes evidence, suggests safer next steps, locates official reporting channels, and exports a structured packet.',
    evidence: 'Shows public-interest product judgment, explainable deterministic scoring, privacy-conscious workflow design, accessible guidance, and automated tests. Live Vercel production route verified.',
    review: 'Safety workflow',
  },
  {
    name: 'redactready-local',
    publicName: 'RedactReady',
    audience: 'Employer',
    status: 'Live',
    repositoryAuthority: 'Portfolio workspace',
    category: 'Privacy tool',
    demo: 'https://ai-project-portfolio-redactready-lo.vercel.app/',
    source: `${repoBase}/tree/main/apps/redactready-local`,
    caseStudy: `${repoBase}/blob/main/projects/redactready-local/CASE_STUDY.md`,
    image: imagePath('redactready-review-workspace.png'),
    stack: ['React', 'TypeScript', 'PDF.js', 'pdf-lib'],
    summary: 'Reviews sensitive files locally, highlights likely private data, supports manual redaction, and exports verification-oriented results.',
    evidence: 'Demonstrates document workflows, local processing, practical threat-model boundaries, true flattened redaction output, and security-minded UX. Live Vercel production route verified.',
    review: 'Privacy depth',
  },
  {
    name: 'layerforge-studio',
    publicName: 'LayerForge Studio',
    audience: 'Employer',
    status: 'Live',
    repositoryAuthority: 'Portfolio workspace',
    category: 'Canvas editor',
    demo: 'https://ai-project-portfolio-layerforge-stu.vercel.app/',
    source: `${repoBase}/tree/main/apps/layerforge-studio`,
    caseStudy: `${repoBase}/blob/main/projects/layerforge-studio/CASE_STUDY.md`,
    image: imagePath('layerforge-studio-home.png'),
    stack: ['React', 'TypeScript', 'Canvas 2D', 'IndexedDB'],
    summary: 'Browser image editor with layered raster documents, painting tools, selections, filters, undo, persistence, and exports.',
    evidence: 'Strong frontend and interaction-depth evidence, including Canvas architecture, command history, local persistence, and dense product UI. Live Vercel production route verified.',
    review: 'Frontend depth',
  },
  {
    name: 'focusforge',
    publicName: 'FocusForge',
    audience: 'Employer',
    status: 'Live',
    repositoryAuthority: 'Portfolio workspace',
    category: 'Productivity game',
    demo: 'https://ai-project-portfolio-focusforge.vercel.app/',
    source: `${repoBase}/tree/main/apps/focusforge`,
    caseStudy: `${repoBase}/blob/main/projects/focusforge/CASE_STUDY.md`,
    image: imagePath('focusforge-home.png'),
    stack: ['React', 'Vite', 'Vitest', 'Local storage'],
    summary: 'Turns focus sessions into civilization growth, research unlocks, streak history, and durable local progress.',
    evidence: 'Shows product-system thinking, stateful UX, persistent client data, testable game rules, and responsive design. Live Vercel production route verified.',
    review: 'Product system',
  },
  {
    name: 'variantvision-pro',
    publicName: 'VariantVision Pro',
    audience: 'Employer',
    status: 'Live',
    repositoryAuthority: 'Portfolio workspace',
    category: 'Research tool',
    demo: 'https://ai-project-portfolio-variantvision.vercel.app/',
    source: `${repoBase}/tree/main/apps/variantvision-pro`,
    caseStudy: `${repoBase}/blob/main/projects/variantvision-pro/CASE_STUDY.md`,
    image: imagePath('variantvision-pro-dashboard.png'),
    stack: ['React', 'TypeScript', 'Bioinformatics', 'Evidence scoring'],
    summary: 'Educational bioinformatics workbench for genetic-variant review, source provenance, amino-acid comparison, evidence scoring, and non-diagnostic reports.',
    evidence: 'Shows complex-domain product architecture, source-transparency UX, research support, and careful non-diagnostic scope boundaries. Live Vercel production route verified.',
    review: 'Research implementation',
  },
  {
    name: 'astra',
    publicName: 'Astra',
    audience: 'Employer',
    status: 'Local',
    repositoryAuthority: 'Portfolio workspace',
    category: 'AI chat workspace',
    demo: null,
    source: `${repoBase}/tree/main/apps/astra`,
    caseStudy: `${repoBase}/blob/main/projects/astra/CASE_STUDY.md`,
    image: imagePath('astra-home.png'),
    stack: ['React', 'TypeScript', 'Express', 'AI workflow'],
    summary: 'Local AI chat workspace with a React interface, Express API layer, model configuration visibility, Markdown rendering, and transcript export.',
    evidence: 'Shows a credible provider-backed application structure beyond a thin interface, with visible configuration and missing-key states.',
    review: 'Local AI app',
  },
  {
    name: 'nexus-play',
    publicName: 'Nexus Play',
    audience: 'Employer',
    status: 'Local',
    repositoryAuthority: 'Portfolio workspace',
    category: 'Platform demo',
    demo: null,
    source: `${repoBase}/tree/main/apps/nexus-play`,
    caseStudy: `${repoBase}/blob/main/projects/nexus-play/CASE_STUDY.md`,
    image: imagePath('nexus-play-home.png'),
    stack: ['React', 'TypeScript', 'Express', 'Product UI'],
    summary: 'Local game storefront and library prototype with catalog browsing, cart, wishlist, simulated checkout, owned-library state, and install-queue concepts.',
    evidence: 'Demonstrates product-state modeling, platform-style consumer flows, and UI architecture without representing simulated commerce as a real marketplace.',
    review: 'Platform workflow',
  },
  {
    name: 'weavestudio',
    publicName: 'WeaveStudio',
    audience: 'Commercial',
    status: 'Acquisition Asset',
    repositoryAuthority: 'Separate authoritative repository',
    category: 'Workflow product',
    demo: 'https://weavestudio-nine.vercel.app/',
    source: 'https://github.com/atomicdjt/weavestudio',
    caseStudy: '/projects/weavestudio',
    image: imagePath('weavestudio-home.png'),
    imageAlt: 'WeaveStudio home screen with options to start or open a workflow',
    stack: ['React', 'TypeScript', 'React Flow', 'Playwright', 'Vercel'],
    summary: 'Local-first visual workflow canvas for turning fragmented notes, transcripts, logs, and research inputs into structured, reviewable deliverables.',
    evidence: 'The demo and source show review checkpoints, portable exports, and a browser-local workspace. Optional provider assistance requires the user’s own key.',
    review: 'Transfer-ready product',
  },
  {
    name: 'quoteforge-local',
    publicName: 'QuoteForge Local',
    audience: 'Commercial',
    status: 'Commercial',
    repositoryAuthority: 'Separate private source repository',
    category: 'Agency quoting product',
    demo: 'https://quoteforge-local.vercel.app/',
    source: null,
    caseStudy: 'https://payhip.com/b/24De9',
    image: imagePath('quoteforge-local-home.png'),
    stack: ['Next.js', 'TypeScript', 'Playwright', 'CSV export', 'Vercel'],
    summary: 'White-label quote-calculator and lead-capture package for agencies, freelancers, WordPress developers, and local-service website implementers.',
    evidence: 'Ten calculator templates, embed and WordPress paths, buyer documentation, licensing, QA scripts, sales materials, and release packaging.',
    review: 'Shipped commercial package',
  },
  {
    name: 'amino-acid-workbench',
    publicName: 'Amino Acid Workbench',
    audience: 'Supplemental',
    status: 'Live',
    repositoryAuthority: 'Legacy static artifact in this repository',
    category: 'Education tool',
    demo: 'https://ai-project-portfolio-amino-workbenc.vercel.app/',
    source: `${repoBase}/tree/main/apps/amino-acid-workbench-legacy`,
    caseStudy: `${repoBase}/blob/main/projects/amino-acid-research-workbench/CASE_STUDY.md`,
    image: null,
    stack: ['Education', 'Bioinformatics', 'Static legacy artifact', 'Vercel'],
    summary: 'Educational workbench concept for comparing amino-acid substitutions and building evidence dossiers.',
    evidence: 'A preserved legacy static build is live on Vercel; the original editable source was not available during migration.',
    review: 'Supplemental research work / legacy static build',
  },
  {
    name: 'garden-grid',
    publicName: 'GardenGrid',
    audience: 'Supplemental',
    status: 'Live',
    repositoryAuthority: 'Portfolio workspace (recovered local source)',
    category: 'Planning tool',
    demo: 'https://ai-project-portfolio-garden-grid.vercel.app/',
    source: `${repoBase}/tree/main/apps/garden-grid-planner`,
    caseStudy: null,
    image: null,
    stack: ['React', 'TypeScript', 'Vite', 'Planning UX', 'Vercel'],
    summary: 'Garden-layout planning concept for arranging beds, companion-planting notes, and seasonal planning.',
    evidence: 'Recovered local source is preserved in this repository and deployed to Vercel after type, lint, and production-build checks.',
    review: 'Supplemental planning product',
  },
  {
    name: 'hearthlink',
    publicName: 'HearthLink',
    audience: 'Supplemental',
    status: 'Live',
    repositoryAuthority: 'Legacy static artifact in this repository',
    category: 'Community concept',
    demo: 'https://ai-project-portfolio-hearthlink.vercel.app/',
    source: `${repoBase}/tree/main/apps/hearthlink-legacy`,
    caseStudy: null,
    image: null,
    stack: ['WebRTC UI', 'P2P concept', 'Static legacy artifact', 'Vercel'],
    summary: 'Peer-to-peer neighborhood-hub concept with explicit offline and signaling limitations.',
    evidence: 'A preserved legacy static demo is live on Vercel. It intentionally runs in offline/demo mode without a signaling server, so no multi-peer service is claimed.',
    review: 'Supplemental offline demo / legacy static build',
  },
];

const technicalFlagships = projects.filter((project) =>
  ['Validation Ledger', 'Trajectory Fidelity Bridge', 'BuildWorld AI', 'WeaveStudio'].includes(project.publicName),
);
const archiveProjects = projects.filter((project) => !technicalFlagships.includes(project));

function App({ pathname = '/' }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [audience, setAudience] = useState('All');

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return archiveProjects.filter((project) => {
      const matchesStatus = status === 'All' || project.status === status;
      const matchesAudience = audience === 'All' || project.audience === audience;
      const searchable = `${project.publicName} ${project.category} ${project.summary} ${project.evidence} ${project.stack.join(' ')}`.toLowerCase();
      return matchesStatus && matchesAudience && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [audience, query, status]);

  const route = pathname.replace(/\/+$/, '').replace(/\.html$/, '');
  if (route === '/review') return <ReviewPath />;
  if (route === caseStudiesRoute) return <CaseStudies />;

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to portfolio content</a>
      <aside className="side-rail" aria-label="Portfolio navigation">
        <a className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">DT</span>
          <span>
            <strong>David Turner</strong>
            <small>Applied AI &amp; Software Reliability</small>
          </span>
        </a>
        <nav aria-label="Portfolio sections">
          <a href="#external-proof"><Sparkles size={18} aria-hidden="true" /> Open-source contributions</a>
          <a href="#flagships"><BriefcaseBusiness size={18} aria-hidden="true" /> Featured projects</a>
          <a href="#case-studies"><BookOpen size={18} aria-hidden="true" /> Case studies</a>
          <a href="#projects"><Layers3 size={18} aria-hidden="true" /> Project catalog</a>
          <a href="#contact"><FileText size={18} aria-hidden="true" /> Contact &amp; résumé</a>
          <a href={repoBase} onClick={() => trackGithubClicked({ destination_type: 'portfolio_repository', surface: 'side_rail' })}><Code2 size={18} aria-hidden="true" /> GitHub repo</a>
        </nav>
      </aside>

      <main id="main-content" tabIndex={-1}>
        <header className="topbar hero">
          <div className="hero-copy">
            <h1>Applied AI Systems &amp; Software Reliability</h1>
            <p>I build agent tooling and reviewable workflows, investigate software failures, and turn fixes into testable changes.</p>
            <div className="topbar-actions" aria-label="Primary portfolio actions">
              <a className="button primary" href="#external-proof" onClick={() => trackCtaClicked({ cta_name: 'review_work', destination_type: 'upstream_contributions', surface: 'home' })}>
                See upstream work <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a className="button secondary" href="#contact"><FileText size={17} aria-hidden="true" /> Contact &amp; résumé</a>
            </div>
          </div>
          <aside className="hero-evidence" aria-labelledby="hero-evidence-title">
            <p>Merged upstream · LanceDB</p>
            <h2 id="hero-evidence-title">Free-threaded Python wheels on four targets</h2>
            <ul className="platform-list" aria-label="Targets validated in the release-wheel dry run">
              <li>Linux x86-64</li><li>Linux ARM64</li><li>macOS ARM64</li><li>Windows x64</li>
            </ul>
            <a href={caseStudiesRoute + '#lancedb'}>Read the LanceDB case study <ArrowUpRight size={16} aria-hidden="true" /></a>
          </aside>
        </header>

        <section id="external-proof" className="external-proof" aria-labelledby="proof-title">
          <div className="section-title">
            <h2 id="proof-title">Selected upstream contributions</h2>
            <a href={repoBase + '/blob/main/docs/professional-evidence/contributions.md'}>Contribution record <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <div className="proof-grid">
            {featuredContributions.map((item) => <ProofCard key={item.title} item={item} />)}
          </div>
        </section>

        <section id="flagships" className="quick-review flagship-section" aria-labelledby="technical-title">
          <div className="section-title">
            <h2 id="technical-title">Featured projects</h2>
            <a href="/review">Five-minute technical review <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <div className="featured-grid flagship-grid">
            {technicalFlagships.map((project) => <ProjectCard key={project.name} project={project} />)}
          </div>
        </section>

        <section id="case-studies" className="case-study-section" aria-labelledby="case-study-title">
          <div className="section-title">
            <h2 id="case-study-title">Engineering case studies</h2>
            <a href={caseStudiesRoute}>Browse all case studies <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <CaseStudyLinks />
        </section>

        <section id="technical-writing" className="case-study-section" aria-labelledby="writing-title">
          <div className="section-title"><h2 id="writing-title">Technical writing</h2></div>
          <p><strong>The Silent Failure Problem</strong> examines how signed zero, integer boundaries and sparse representations challenge software verification.</p>
          <div className="card-actions">
            <ExternalLink href="https://dev.to/atomicdjt/the-silent-failure-problem-why-passing-tests-is-not-proof-of-correctness-3jif">Read on DEV</ExternalLink>
            <ExternalLink href="https://davidturnerwrites.substack.com/p/the-silent-failure-problem-why-passing">Read on Substack</ExternalLink>
            <ExternalLink href="https://medium.com/@david-turner/the-silent-failure-problem-why-passing-tests-is-not-proof-of-correctness-6bda37e6c10e">Read on Medium</ExternalLink>
          </div>
          <p><strong>When Research Evidence Stops Surviving Product Decisions</strong> is published by the ResearchOps Community.</p>
          <div className="card-actions">
            <ExternalLink href="https://medium.com/researchops-community/when-research-evidence-stops-surviving-product-decisions-183579089904">Read in ResearchOps Community</ExternalLink>
          </div>
        </section>

        <section id="capabilities" className="technical-depth" aria-labelledby="capabilities-title">
          <div className="section-title"><h2 id="capabilities-title">Technical capabilities</h2></div>
          <div className="depth-grid">
            <DepthLink icon={<Network size={19} aria-hidden="true" />} title="AI interoperability and evaluation" text="Normalize agent traces and document what survives conversion, with schema checks and inspectable fidelity reports." href={caseStudiesRoute + '#trajectory-fidelity-bridge'} />
            <DepthLink icon={<ShieldCheck size={19} aria-hidden="true" />} title="Failure analysis and verification" text="Reproduce state and recovery failures, write targeted regressions, and verify native build artifacts." href={caseStudiesRoute + '#lancedb'} />
            <DepthLink icon={<Code2 size={19} aria-hidden="true" />} title="Workflow implementation" text="Build browser-local review workflows with traceable evidence, human checkpoints, and portable exports." href={caseStudiesRoute + '#validation-ledger'} />
          </div>
        </section>

        <section id="projects" className="project-browser archive-section" aria-labelledby="projects-title">
          <div className="section-title browser-title">
            <div>
              <h2 id="projects-title">Project catalog</h2>
            </div>
            <p className="archive-count">{archiveProjects.length} supporting projects</p>
          </div>
          <details className="archive-details">
            <summary>Open the searchable project archive</summary>
            <div className="filters archive-controls">
              <label className="search-field">
                <Search size={16} aria-hidden="true" />
                <span className="sr-only">Search projects</span>
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects" />
              </label>
              <select value={audience} onChange={(event) => setAudience(event.target.value)} aria-label="Filter by audience">
                <option>All</option><option>Employer</option><option>Technical</option><option>Commercial</option><option>Supplemental</option>
              </select>
              <select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status">
                <option>All</option><option>Live</option><option>Published</option><option>Local</option><option>Commercial</option><option>Acquisition Asset</option>
              </select>
            </div>
            <p className="filter-summary" role="status" aria-live="polite">Showing {filteredProjects.length} of {archiveProjects.length} projects.</p>
            <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Status and authority</th>
                  <th>What it does and evidence</th>
                  <th>Links</th>
                  <th>Tech / framing</th>
                </tr>
              </thead>
              <tbody>
                {filteredProjects.map((project) => (
                  <tr key={project.name}>
                    <td data-label="Project">
                      <div className="project-cell">
                        <ProjectThumb project={project} />
                        <div><strong>{project.publicName}</strong><span>{project.category}</span></div>
                      </div>
                    </td>
                    <td data-label="Status and authority">
                      <StatusChip status={project.status} />
                      <small>{project.repositoryAuthority}</small>
                    </td>
                    <td data-label="What it does">
                      <p>{project.summary}</p>
                      <small><strong>Evidence:</strong> {project.evidence}</small>
                    </td>
                    <td data-label="Links">
                      <div className="link-stack">
                        {project.demo ? <ProjectLink project={project} surface="archive" kind="demo" href={project.demo}>Vercel demo</ProjectLink> : <span>No current Vercel demo</span>}
                        {project.source && project.source !== project.caseStudy ? <ProjectLink project={project} surface="archive" kind="source" href={project.source}>Source</ProjectLink> : null}
                        {project.caseStudy ? <ProjectLink project={project} surface="archive" kind="case_study" href={project.caseStudy}>{project.audience === 'Commercial' ? 'Product details' : 'Case study'}</ProjectLink> : <span>No portfolio case study</span>}
                      </div>
                    </td>
                    <td data-label="Tech / framing"><div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></td>
                  </tr>
                ))}
                {filteredProjects.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="empty-results">No projects match the current filters. Try clearing a filter or using a broader search.</td>
                  </tr>
                ) : null}
              </tbody>
            </table>
            </div>
          </details>
        </section>

        <SiteFooter />
      </main>
    </div>
  );
}

function CaseStudyLinks() {
  return (
    <ul className="case-study-links">
      {caseStudies.map((study) => (
        <li key={study.id}>
          <a href={caseStudiesRoute + '#' + study.id}>
            <span><strong>{study.name}</strong><span>{study.summary}</span></span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function CaseStudies() {
  return (
    <main className="review-page case-studies-page" id="main-content">
      <a className="review-back" href="/#case-studies">← Portfolio hub</a>
      <header className="review-hero">
        <h1>Engineering case studies</h1>
        <p>Investigations and implementations with the decisions, validation evidence, and limits behind each.</p>
      </header>
      <nav aria-label="Jump to a case study"><CaseStudyLinks /></nav>
      {caseStudies.map((study) => (
        <article key={study.id} id={study.id} className="study-detail" aria-labelledby={study.id + '-title'}>
          <header>
            <p>{study.name}</p>
            <h2 id={study.id + '-title'}>{study.title}</h2>
          </header>
          {study.media && (
            <section aria-label="Listening and editing demos">
              <h3>Listen to Outro V6.5</h3>
              <p>A 53-second recreation of the outro from Pink Floyd’s <i>Comfortably Numb</i>.</p>
              <audio controls preload="none" aria-label="Outro V6.5" style={{ width: '100%' }} src={study.media.audio} />
              <h3>Watch the held D edit at 0:39.596</h3>
              <video controls playsInline preload="none" aria-label="Held D walkthrough" poster={study.media.poster} style={{ display: 'block', width: '100%', maxWidth: '48rem' }}>
                <source src={study.media.video} type="video/mp4" />
                <track default kind="captions" srcLang="en" label="English" src={study.media.captions} />
              </video>
              <p><a href={study.media.captions}>Read the timed transcript</a></p>
            </section>
          )}
          {study.sections.map(([heading, body]) => <section key={heading}><h3>{heading}</h3><p>{body}</p></section>)}
          <ul className="study-sources" aria-label={study.name + ' sources'}>
            {study.links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
          </ul>
        </article>
      ))}
      <p className="study-disclosure">AI tools supported research, implementation, testing, and drafting. David Turner directed the work and is responsible for the published changes and claims. Reviewer and hosted CI results are identified where the primary records support them.</p>
    </main>
  );
}

function ReviewPath() {
  return (
    <main className="review-page">
      <a className="review-back" href="/">← Portfolio hub</a>
      <header className="review-hero">
        <h1>A five-minute technical proof review.</h1>
        <p><a href={caseStudiesRoute + '#lancedb'}>Start with the LanceDB release-engineering case</a> or <a href={caseStudiesRoute}>browse all engineering case studies</a>.</p>
        <p>Four core technical projects show evidence-to-decision workflows, agent-trace interoperability, systems reasoning, and reviewable delivery. Review each in order, then inspect the source and validation evidence that matters to you.</p>
      </header>
      <ol className="review-steps">
        {technicalFlagships.map((project, index) => (
          <li key={project.name}>
            <span className="review-number">0{index + 1}</span>
            <div>
              <p className="review-label">{project.review}</p>
              <h2>{project.publicName}</h2>
              <p>{project.evidence}</p>
              <div className="card-actions">
              {project.demo ? <ProjectLink project={project} surface="review_path" kind="demo" href={project.demo}>{project.demoLabel || 'Open live demo'}</ProjectLink> : null}
              {project.source ? <ProjectLink project={project} surface="review_path" kind="source" href={project.source}>Inspect source</ProjectLink> : null}
              {project.caseStudy ? <ProjectLink project={project} surface="review_path" kind="case_study" href={`/projects/${project.name}`}>Read case study</ProjectLink> : null}
              </div>
            </div>
          </li>
        ))}
      </ol>
      <section className="review-boundary">
        <h2>Evidence boundary</h2>
        <p>These products demonstrate documented implementation, testing, and public review paths. They do not claim verified revenue, active users, completed acquisitions, professional certification, or compliance status unless separately evidenced.</p>
      </section>
    </main>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <ProjectThumb project={project} large />
      <div className="card-body">
        <div className="card-meta"><StatusChip status={project.status} /><span>{project.review}</span></div>
        <h3>{project.publicName}</h3>
        <p>{project.summary}</p>
        <strong>Why review it</strong>
        <p>{project.evidence}</p>
        <small>{project.repositoryAuthority}</small>
        <div className="card-actions">
          {project.demo ? <ProjectLink project={project} surface="flagship_card" kind="demo" href={project.demo}>{project.demoLabel || 'Vercel demo'}</ProjectLink> : null}
          {project.source ? <ProjectLink project={project} surface="flagship_card" kind="source" href={project.source}>Source</ProjectLink> : null}
          {project.caseStudy ? <ProjectLink project={project} surface="flagship_card" kind="case_study" href={project.caseStudy}>{project.caseStudy.startsWith('/projects/') ? 'Project details' : 'Case study'}</ProjectLink> : null}
        </div>
      </div>
    </article>
  );
}

function ProjectThumb({ project, large = false }) {
  const [imageFailed, setImageFailed] = useState(false);
  const imageClass = `project-thumb${large ? ' large' : ''}${project.imageFit === 'contain' ? ' project-thumb--contain' : ''}`;
  if (project.image && !imageFailed) return <img className={imageClass} src={project.image} alt={project.imageAlt || `${project.publicName} screenshot`} loading="lazy" decoding="async" onError={() => setImageFailed(true)} />;
  return <div className={large ? 'project-thumb large generated-thumb' : 'project-thumb generated-thumb'} aria-hidden="true"><span>{project.publicName.split(' ').map((word) => word[0]).join('').slice(0, 3)}</span><small>{project.category}</small></div>;
}

function ProofCard({ item }) {
  return <article className="proof-card"><h3>{item.title}</h3><p>{item.text}</p><div className="card-actions">{item.links.map(([label, href]) => <ExternalLink key={href} href={href}>{label}</ExternalLink>)}</div></article>;
}

function SiteFooter() {
  return (
    <footer id="contact" className="site-footer" aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title">Work with me</h2>
        <p>Open to remote employment, technical contracts, and collaborations in applied AI, software reliability, and workflow implementation.</p>
      </div>
      <nav aria-label="Professional contact links">
        <a href={contact}>Email</a>
        <a href={linkedIn}>LinkedIn</a>
        <a href={profile}>GitHub profile</a>
        <a href="/David-Turner-Resume.pdf" download>Download résumé (PDF)</a>
      </nav>
      <small>AI tools assist with research, implementation, tests, and drafting. I direct the work and take responsibility for what I publish.</small>
    </footer>
  );
}

function StatusChip({ status }) {
  const className = status.toLowerCase().replaceAll(' ', '-');
  return <span className={`status-chip ${className}`}>{status}</span>;
}

function ExternalLink({ href, children, onClick }) {
  const handleClick = () => {
    onClick?.();
    if (!onClick && href.startsWith('https://github.com/')) trackGithubClicked({ destination_type: 'github', surface: 'external_link' });
  };
  return <a href={href} target="_blank" rel="noreferrer" onClick={handleClick}>{children} <ArrowUpRight size={14} aria-hidden="true" /></a>;
}

function ProjectLink({ project, surface, kind, href, children }) {
  const handleClick = () => {
    const properties = { project_slug: project.name, project_name: project.publicName, surface };
    trackProjectViewed(properties);
    if (kind === 'demo') trackDemoStarted(properties);
    if (href.startsWith('https://github.com/')) trackGithubClicked({ ...properties, destination_type: kind === 'source' ? 'project_source' : 'project_case_study' });
  };
  return <ExternalLink href={href} onClick={handleClick}>{children}</ExternalLink>;
}

function DepthLink({ icon, title, text, href }) {
  return <a className="depth-link" href={href}>{icon}<strong>{title}</strong><span>{text}</span></a>;
}

export default App;
