# Roadmap — Website

## Objective

Build the official CyberPapayas website as an independent,
automatable, secure editorial platform based on Content as Code.

## Target Architecture

- Astro.
- Markdown and MDX.
- HTML, CSS, and SVG.
- GitHub Actions.
- GitHub Pages.
- Target domain: cyberpapayas.org.

## Principles

- Static First.
- Code First Design.
- Content as Code.
- Docs as Code.
- Context as Code.
- Security by Design.
- Single Source of Truth.

## Progress Snapshot — 2026-12-13

Checked items describe completed work within the stated scope, not completion
of the entire phase. This update is based on the local repository and work
previously verified in this project. The first deployment was validated earlier;
Actions and the public site were not rechecked during this documentation update.

- The static Astro project and provisional homepage exist, with a GitHub Pages workflow.
- The current site is configured for `https://cyberpapayas.github.io/`.
- The [CyberPapayas/brand repository](https://github.com/CyberPapayas/brand) is the source of truth.
- The sibling `brand` repository contains the visual references and resource libraries.
  Their availability does not mean they are integrated into the website.
- `cyberpapayas.org` remains a target domain. Custom-domain publication is deferred
  until explicitly requested.

### Brand Readiness vs. Website Integration

| Resource                     | Prepared in `brand`                                       | Website status                                                                                    |
| ---------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Identity and editorial modes | Manuals, tokens and three-mode color preview              | Editorial mode components remain pending.                          |
| Typography                   | Local Space Grotesk and IBM Plex Mono files with licenses | CSS names the families, but the website does not load the font files yet.                         |
| Isotipo                      | Reference SVG and variants                                | SVG appears in the homepage and favicon; reusable component and variant handling remain pending.  |
| Moodboard and brandboard     | Images and HTML reference boards                          | Available as design references; not website pages or components.                                  |
| Supergraphics                | Nine SVG resources, three-mode catalog and usage examples | Not yet incorporated into the website.                                                            |
| Color and typography tokens  | Structured JSON definitions                               | Homepage uses local CSS values; direct consumption or controlled synchronization remains pending. |

### Editorial Mode Mapping

| Mode                           | Editorial purpose                                                          | Website implementation      |
| ------------------------------ | -------------------------------------------------------------------------- | --------------------------- |
| `light-mode` / Light Editorial | Accessible, nontechnical explanations and digital self-care — No dé papaya | Pending reusable templates. |
| `dark-mode` / Dark Laboratory  | Technical explanations, research and labs — Anatomía de un papayazo        | Pending reusable templates. |
| `papaya-mode` / Alert          | Alerts, news and current events — Papayazos                                | Pending reusable templates. |

Color proportions and visual specifications are documented in the brand manuals and tokens. These are editorial treatments;
this roadmap does not assume that a global theme switcher is required.

## Phase 1 — Infrastructure

- [x] Confirm creation of the public repository.
- [x] Clone the repository to the local environment.
- [x] Initialize the Astro project.
- [x] Configure `.gitignore`.
- [x] Create `README.md`.
- [x] Create `AGENTS.md`.
- [x] Create `ROADMAP.md`.
- [ ] Create architecture documentation.
- [ ] Verify/configure protection for the default branch (remote settings not checked here).
- [x] Scope workflow permissions: `contents: read` by default; `pages: write` and `id-token: write` only for deployment.
- [x] Configure deployment to GitHub Pages.
- [x] Validate the first deployment (previously completed; not a fresh deployment check).

## Phase 2 — Design System Foundations

- [x] Link `AGENTS.md` to the authoritative brand repository.
- [x] Document the three editorial modes and their association with content.
- [ ] Define a versioned asset/token synchronization process with `brand`, without adding a submodule by default.
- [ ] Consume the color design tokens.
- [ ] Consume the typography design tokens.
- [ ] Incorporate Space Grotesk.
- [ ] Incorporate IBM Plex Mono.
- [x] Incorporate the reference isotipo into the provisional homepage and favicon.
- [ ] Extract reusable SVG identity components and support the required variants.
- [ ] Implement a grid system.
- [ ] Implement supergraphics.
- [ ] Implement reusable components.
- [x] Implement responsive layout for the provisional homepage.
- [ ] Extend responsive layouts to shared components and editorial templates.
- [ ] Validate visual accessibility.

## Phase 3 — Content Architecture

- [ ] Configure Astro Content Collections.
- [ ] Configure MDX integration.
- [ ] Define the editorial schema.
- [ ] Define the content taxonomy.
- [ ] Define metadata and references.
- [ ] Define author identification.
- [ ] Implement content validation.
- [ ] Define media asset organization.

## Phase 4 — Editorial Products

### Papayazos

- [ ] Implement Alert / `papaya-mode` for alerts and news.
- [ ] Implement the news listing.
- [ ] Implement the publication template.
- [ ] Add references and dates.
- [ ] Implement related content.

### No dé papaya

- [ ] Implement Light Editorial / `light-mode` for nontechnical explanations and digital self-care.
- [ ] Implement a template for educational articles.
- [ ] Implement reusable infographics.
- [ ] Implement educational diagrams.
- [ ] Implement recommendation components.

### Anatomía de un papayazo

- [ ] Implement Dark Laboratory / `dark-mode` for technical explanations and labs.
- [ ] Implement a technical research template.
- [ ] Implement code highlighting.
- [ ] Implement Mermaid diagrams.
- [ ] Implement protocol diagrams.
- [ ] Implement technical references.

### Cazando papayas

- [ ] Implement a workshop catalog.
- [ ] Implement workshop description pages.
- [ ] Add educational materials.
- [ ] Define registration mechanisms.

## Phase 5 — Navigation and Experience

- [x] Implement a provisional homepage introducing the editorial products.
- [ ] Build the editorial homepage with real content listings.
- [x] Add provisional navigation to the editorial section and GitHub.
- [ ] Implement full primary navigation across site pages.
- [ ] Implement navigation by product.
- [ ] Implement navigation by topic.
- [ ] Implement content search.
- [ ] Implement the About CyberPapayas page.
- [ ] Implement the contact page.
- [ ] Implement the editorial policy page.
- [ ] Implement responsive design.
- [ ] Validate keyboard navigation.

## Phase 6 — Graphic Production

- [x] Prepare brandboard, moodboard and supergraphic examples in `brand` as references.
- [ ] Integrate programmable editorial templates with website content and tokens.
- [ ] Implement asset rendering with Playwright.
- [ ] Implement 1:1 export.
- [ ] Implement 4:5 export.
- [ ] Implement 9:16 export.
- [ ] Implement 16:9 export.
- [ ] Validate consistency with the design tokens.
- [ ] Evaluate integration with Remotion.

## Phase 7 — SEO and Distribution

- [x] Add title and description metadata to the provisional homepage.
- [ ] Implement reusable SEO metadata for editorial pages.
- [x] Add basic Open Graph text metadata to the homepage.
- [ ] Add Open Graph images and per-publication metadata.
- [ ] Configure a sitemap.
- [ ] Configure RSS.
- [x] Configure the homepage canonical URL from `Astro.site`.
- [ ] Configure canonical URLs for future editorial routes.
- [ ] Implement structured data.
- [ ] Validate indexing.
- [ ] Define a multichannel distribution strategy.

## Phase 8 — Security and Quality

- [x] Record the initial dependency audit findings in `README.md`.
- [ ] Review and resolve the recorded dependency findings; retain the current Astro version unless an update is explicitly authorized.
- [ ] Configure Dependabot.
- [ ] Implement static analysis.
- [ ] Implement secret detection.
- [ ] Validate external content.
- [ ] Avoid executing untrusted MDX.
- [ ] Implement automated tests.
- [ ] Implement accessibility tests.
- [ ] Implement visual regression tests.
- [ ] Evaluate performance with Lighthouse.
- [ ] Document the threat model.

## Phase 9 — Official Domain

- [ ] Confirm domain availability.
- [ ] Acquire cyberpapayas.org.
- [ ] Configure DNS.
- [ ] Configure DNSSEC.
- [ ] Configure a custom domain in GitHub Pages.
- [ ] Validate HTTPS.
- [ ] Validate redirects and canonical URLs.

## Phase 10 — Editorial Automation

- [ ] Define the editorial pipeline architecture.
- [ ] Define information sources.
- [ ] Implement ingestion and deduplication.
- [ ] Implement editorial classification.
- [ ] Implement source verification.
- [ ] Implement AI-assisted generation.
- [ ] Implement human review.
- [ ] Implement automated publishing.
- [ ] Implement monitoring and corrections.
- [ ] Evaluate the editorial-pipeline repository.

## Cross-cutting Workstream — AI-Assisted Development Optimization

This workstream supports all website phases. Execute its phases in the order below,
prioritizing input-token optimization before output-token optimization. All activities
remain pending; this roadmap update records the plan without implementing optimizations.

### Phase 1 — Input Token Optimization

- [ ] Measure baseline OpenCode token consumption.
- [ ] Optimize `AGENTS.md` and global instructions.
- [ ] Remove redundant instructions.
- [ ] Load skills on demand.
- [ ] Reduce unnecessary MCP tools.
- [ ] Implement selective file reading.
- [ ] Evaluate session strategies, compaction, and cache reuse.

### Phase 2 — Output Token Optimization

- [ ] Evaluate Thinking enabled and disabled.
- [ ] Adjust reasoning effort to task complexity.
- [ ] Reduce unnecessary responses and reasoning.

### Phase 3 — Local Model Benchmark

- [ ] Evaluate models compatible with Ryzen 7 7730U and 16 GB of RAM.
- [ ] Measure input tokens, output tokens, generation speed, latency, RAM usage, and quality.
- [ ] Use the initial Qwen3.5 4B benchmark below as a reference for comparisons.

Initial benchmark supplied for planning; not rerun during this update.
Values retain the supplied notation: periods separate thousands and commas mark decimals.

| Metric           | Thinking ON | Thinking OFF |
| ---------------- | ----------- | ------------ |
| Input tokens     | 28          | 30           |
| Generated tokens | 2.085       | 11           |
| Speed (tok/s)    | 8,26        | 9,54         |
| Total time       | 252 s       | 6,88 s       |

### Phase 4 — Hybrid Model Strategy

- [ ] Classify tasks by complexity.
- [ ] Delegate simple tasks to Ollama.
- [ ] Reserve cloud models for complex tasks.
- [ ] Evaluate automatic routing through agents and workflows.
- [ ] Optimize consumption of the ChatGPT Plus usage allowance.

### Phase 5 — Validation and Documentation

- [ ] Compare the initial configuration with the optimized configuration.
- [ ] Establish performance, quality, and consumption indicators.
- [ ] Document technical decisions and reproducible results, including model versions,
  quantization, prompts, configuration, and measurement procedure.

## Diagnóstico digital — Personalized care plan

- [ ] Prioritize adapting each Manual de cibercuidados card to the time and technical help the person already selected. Surface one concrete first action when time is limited.
- [ ] Use the selected support network to explain when to ask for help and what to ask for in each relevant incident scenario. Reuse existing questionnaire answers.
- [ ] Expand scenario coverage beyond email, mobile devices and cloud storage.
- [ ] Build **Civil Digital Weakness (CDW)** from weaknesses already described in assets and controls. Give each observable condition a stable ID such as `CDW-001`. Record its title, description, category, assessment question and answer indicating exposure, references, and editorial status.
- [ ] Link CDW entries to assets, controls and scenarios through `assetIds`, `controlIds` and `scenarioIds`. Each relationship is many-to-many. Assess impact and likelihood per scenario and attach incident response guidance to that scenario.
- [ ] Create the **Civil Digital Attack Pattern (CDAP)** catalog for recurring attack patterns affecting civil society, with stable IDs such as `CDAP-001`.
- [ ] Verify the full questionnaire, risk map and personalized manual in desktop and mobile browsers, including unanswered ratings and cases without an identified support network.

### Diagnostic development plan

Follow the [eight-step flow](docs/diagnostic-flow.md) and the
[CDDC distribution contract](https://github.com/Civil-Digital-Defense-Commons/knowledge/blob/main/ARCHITECTURE.md).
Obtain explicit approval before implementing each MVP.

#### MVP 1 · 2D attack surface · Steps 1–4

Use a reviewed, versioned CDDC distribution with fictional examples. Report
mapping gaps upstream. Do not define catalog terms in the application.

- [ ] Complete steps 1–4 without a matching profile.
- [ ] Combine suggestions without duplicates and offer the full list at each selection step.
- [ ] Explain why a pair appeared and let the person change its status.
- [ ] Remove an asset without leaving stale entries in the matrix.
- [ ] Offer equivalent list controls on mobile and by keyboard, without relying on color or hover.

Pause here for feedback before building MVP 2.

#### MVP 2 · Threats and weaknesses · Steps 5–6

- [ ] Distinguish an applicable route from a confirmed weakness.
- [ ] Allow unanswered checks without assuming exposure.
- [ ] Show threats even when no weakness has been documented.
- [ ] Include accidental events without requiring an actor or attack vector.

#### MVP 3 · 3D risk surface · Step 7

- [ ] Keep scenarios sharing a coordinate individually inspectable.
- [ ] Document the aggregation rule before showing one height for multiple scenarios.
- [ ] Distinguish unrated scenarios from low scores.
- [ ] Keep events without a vector visible in the table.

#### MVP 4 · Personal protection plan · Step 8

- [ ] Adjust recommendations without changing the original assessment.
- [ ] If no option fits, explain which constraint matters and let the person revisit it.
- [ ] Distinguish choosing a measure from confirming its implementation.

## Next Action

Complete the first website integration of the prepared brand system:

1. Document the asset/token synchronization decision and source version.
2. Load the local Space Grotesk and IBM Plex Mono fonts with their licenses.
3. Integrate color and typography tokens, reusable identity components and selected supergraphics.
4. Build the three editorial treatments using the mode mapping above.
5. Validate accessibility and desktop/mobile layouts, then run the existing Astro build.

Keep the current Astro version and default GitHub Pages domain. Content Collections,
the editorial schema and product templates follow this foundation. Publication of
new changes requires an explicit request; local completion does not imply deployment.

## Maintenance Policy

- Record architectural decisions as ADRs.
- Keep `AGENTS.md` up to date.
- Update the roadmap at the end of each phase.
- Consume the official brand definitions.
- Avoid duplicating design tokens.
- Avoid unnecessary dependencies and infrastructure.
