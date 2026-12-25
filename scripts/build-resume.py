"""Build the public résumé with Python 3 and reportlab==4.4.10."""
from pathlib import Path
from xml.sax.saxutils import escape, quoteattr

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import PageBreak, Paragraph, SimpleDocTemplate, Spacer

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "apps/portfolio-hub/public/David-Turner-Resume.pdf"
INK = colors.HexColor("#17283c")
ACCENT = colors.HexColor("#126c77")
MUTED = colors.HexColor("#46586a")
styles = {
    "name": ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=25, leading=29, textColor=INK, spaceAfter=4),
    "tag": ParagraphStyle("tag", fontName="Helvetica-Bold", fontSize=11, leading=15, textColor=ACCENT, spaceAfter=8),
    "contact": ParagraphStyle("contact", fontName="Helvetica", fontSize=9, leading=13, textColor=MUTED, spaceAfter=13),
    "section": ParagraphStyle("section", fontName="Helvetica-Bold", fontSize=12, leading=16, textColor=ACCENT, spaceBefore=11, spaceAfter=5),
    "body": ParagraphStyle("body", fontName="Helvetica", fontSize=10, leading=14, textColor=INK, spaceAfter=7),
    "small": ParagraphStyle("small", fontName="Helvetica", fontSize=9, leading=12, textColor=MUTED, spaceAfter=5),
}

def link(label, url):
    return f'<link href={quoteattr(url)} color="#126c77">{escape(label)}</link>'

story = []
def p(text, style="body"):
    story.append(Paragraph(text, styles[style]))

def section(title):
    p(title.upper(), "section")

def item(title, text, url=None):
    label = link(title, url) if url else escape(title)
    p(f"<b>{label}</b> — {escape(text)}")

p("DAVID TURNER", "name")
p("APPLIED AI SYSTEMS · SOFTWARE RELIABILITY · OPEN-SOURCE ENGINEERING", "tag")
p("Richmond, Virginia · (804) 296-4213 · " + link("davidelsey9513@gmail.com", "mailto:davidelsey9513@gmail.com") +
  "<br/>" + link("GitHub", "https://github.com/atomicdjt") + " · " +
  link("LinkedIn", "https://www.linkedin.com/in/david-turner-6052491a2") + " · " +
  link("Portfolio", "https://ai-project-portfolio-portfolio-hub.vercel.app/"), "contact")
section("Professional profile")
p("Independent applied-AI systems builder and open-source contributor focused on developer tooling, agent interoperability, software reliability, regression testing, and technical documentation. As of December 25, 2026, 19 authored PRs had merged across six external repositories. Brings more than seven years of security, asset-protection, and retail-operations experience.")
p("Public research materials include " + link("Project SYNAPSE", "https://github.com/atomicdjt/project-synapse-research") + " and an " + link("Allen Neuropixels preprint", "https://github.com/atomicdjt/allen-neuropixels-peer-history") + ". The preprint has not been peer reviewed.", "small")
section("Technical capabilities")
p("<b>Software and quality</b> — Python, TypeScript, JavaScript, Git, GitHub Actions, pytest, Vitest, Playwright, CLI tools, regression and differential testing, JSON/JSONL, SQLite.")
p("<b>AI and systems</b> — AI-assisted development, agent-session normalization, workflow design, human review gates, evidence traceability, failure-mode analysis, Rust/Python interoperability.")
p("<b>Release and documentation</b> — Cross-platform build matrices, wheel ABI and metadata validation, developer guides, SOPs, architecture notes, incident reporting and reviewer handoffs.")
section("Selected engineering projects")
item("Trajectory Fidelity Bridge", "Published Python CLI that normalizes supported coding-agent histories to ATIF, with schema checks, fidelity and loss reporting, heuristic redaction and documented compatibility limits.", "https://github.com/atomicdjt/trajectory-fidelity-bridge")
item("Validation Ledger", "Browser-local evidence workspace connecting sources, claims, counterevidence and decisions, with revision-integrity and import checks.", "https://github.com/atomicdjt/validation-ledger")
item("WeaveStudio", "Local-first visual workflow canvas with review checkpoints, restoration and portable Markdown, PDF and JSON exports.", "https://github.com/atomicdjt/weavestudio")
item("BuildWorld AI", "Graph simulation lab for reproducible experiments, cascade-risk review, optimization suggestions and reports.", "https://github.com/atomicdjt/buildworld-ai")
item("CrewAI Stripe Recovery Fixture", "Python and SQLite fault-injection tests for ambiguous responses and conservative recovery using a local provider double.", "https://github.com/atomicdjt/crewai-stripe-recovery-fixture")
section("Selected upstream contributions")
item("Home Assistant #55484 and #57204", "Merged picker accessibility fixes and integration-name announcements. The follow-up verified Chromium live-region text and keyboard behavior.", "https://github.com/home-assistant/frontend/pull/55484")
item("LanceDB #4961", "Merged free-threaded CPython 3.15 wheel support. Hosted dry run checked builds and metadata on four targets, with publication skipped.", "https://github.com/lancedb/lancedb/pull/4961")
item("OpenClaw #187880", "Merged Workboard capacity fix. A maintainer reproduced the scheduling failure and compared the candidate against the base.", "https://github.com/openclaw/openclaw/pull/187880")
story.append(PageBreak())
p("DAVID TURNER", "tag")
section("Additional engineering evidence")
item("Grid Dynamics Rosetta #320", "Merged a command-matching change that removed repeated scanning. Upstream review compared behavior and scaling on tested inputs.", "https://github.com/griddynamics/rosetta/pull/320")
item("Super Productivity #11273", "Merged a fix for partial custom weekdays in recurring tasks created through the local REST API.", "https://github.com/super-productivity/super-productivity/pull/11273")
p("Open proposals include DataFusion signed-zero ordering, Dask integer SQL partitions, scikit-learn sparse input support and Anthropic SDK fixes. Their tests and review limits are documented in the " + link("contribution inventory", "https://github.com/atomicdjt/AI-Project-Portfolio/blob/main/docs/professional-evidence/contributions.md") + ".")
section("Publication and technical writing")
item("The Silent Failure Problem", "Technical article on signed zero, integer partition boundaries and sparse representations. Published on DEV, Substack and Medium.", "https://dev.to/atomicdjt/the-silent-failure-problem-why-passing-tests-is-not-proof-of-correctness-3jif")
item("When Research Evidence Stops Surviving Product Decisions", "Published by ResearchOps Community on Medium in October 2026.", "https://medium.com/researchops-community/when-research-evidence-stops-surviving-product-decisions-183579089904")
section("Professional experience")
item("Signal Security · Security Officer · Oct 2024–Apr 2026", "Maintained access, patrol and escalation procedures. Documented factual incident reports and shift handoffs across variable site requirements.")
item("Best Buy · Retail Warehouse Associate · Nov 2023–Aug 2024 and Apr–Sep 2025", "Coordinated receiving, inventory placement, order fulfillment, staging and pickup readiness with accurate process handoffs.")
item("GardaWorld Security Services · Security Officer · May–Dec 2023", "Performed patrols, access monitoring, property checks and incident escalation. Documented procedural exceptions.")
item("Walmart · Asset Protection Investigator · Mar 2022–Jan 2023", "Investigated loss-prevention and process gaps and developed associate training checklists. Contributed to a team-reported shrink reduction exceeding 20% over approximately two months.")
item("Best Buy · Asset Protection Team Lead · Jun 2018–Mar 2019", "Promoted within two months. Received Operations MVP and Employee of the Month recognition. Coordinated monitoring, transaction validation, training and incident response.")
p("Earlier Virginia retail and service roles, 2015–2022 — customer-facing operations, inventory, sales, cashiering and facility coverage.", "small")
section("Professional development")
p("Google Prompting Essentials (2026) · Duke University Python Scripting (2026) · IBM Python Basics for Data Science (2026) · Introduction to Project Management (2026) · Business Analysis &amp; Process Management (2022).")
p("Open to remote employment, technical contracts and collaboration in applied AI, software reliability, technical operations and workflow implementation.")
p("AI tools supported research, implementation, testing and drafting. I direct the work and take responsibility for published changes and claims.", "small")

def footer(canvas, doc):
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(MUTED)
    canvas.drawString(48, 27, "David Turner · Updated December 25, 2026")
    canvas.drawRightString(564, 27, str(doc.page))

doc = SimpleDocTemplate(str(OUTPUT), pagesize=(612, 792), rightMargin=48, leftMargin=48,
                        topMargin=40, bottomMargin=45, title="David Turner — Résumé", author="David Turner")
doc.build(story, onFirstPage=footer, onLaterPages=footer)
