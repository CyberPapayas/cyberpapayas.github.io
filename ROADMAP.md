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

## Phase 1 — Infrastructure

- [ ] Confirm creation of the public repository.
- [ ] Clone the repository to the local environment.
- [ ] Initialize the Astro project.
- [ ] Configure `.gitignore`.
- [ ] Create `README.md`.
- [ ] Create `AGENTS.md`.
- [ ] Create `ROADMAP.md`.
- [ ] Create architecture documentation.
- [ ] Configure protection for the default branch.
- [ ] Configure least-privilege permissions for GitHub Actions.
- [ ] Configure deployment to GitHub Pages.
- [ ] Validate the first deployment.

## Phase 2 — Design System Foundations

- [ ] Define integration with the brand repository.
- [ ] Consume the color design tokens.
- [ ] Consume the typography design tokens.
- [ ] Incorporate Space Grotesk.
- [ ] Incorporate IBM Plex Mono.
- [ ] Incorporate SVG identifiers.
- [ ] Implement a grid system.
- [ ] Implement supergraphics.
- [ ] Implement reusable components.
- [ ] Implement responsive layouts.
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

- [ ] Implement the Alert graphic mode.
- [ ] Implement the news listing.
- [ ] Implement the publication template.
- [ ] Add references and dates.
- [ ] Implement related content.

### No dé papaya

- [ ] Implement Light Editorial mode.
- [ ] Implement a template for educational articles.
- [ ] Implement reusable infographics.
- [ ] Implement educational diagrams.
- [ ] Implement recommendation components.

### Anatomía de un papayazo

- [ ] Implement Dark Laboratory mode.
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

- [ ] Implement the homepage.
- [ ] Implement primary navigation.
- [ ] Implement navigation by product.
- [ ] Implement navigation by topic.
- [ ] Implement content search.
- [ ] Implement the About CyberPapayas page.
- [ ] Implement the contact page.
- [ ] Implement the editorial policy page.
- [ ] Implement responsive design.
- [ ] Validate keyboard navigation.

## Phase 6 — Graphic Production

- [ ] Define programmable templates.
- [ ] Implement asset rendering with Playwright.
- [ ] Implement 1:1 export.
- [ ] Implement 4:5 export.
- [ ] Implement 9:16 export.
- [ ] Implement 16:9 export.
- [ ] Validate consistency with the design tokens.
- [ ] Evaluate integration with Remotion.

## Phase 7 — SEO and Distribution

- [ ] Configure SEO metadata.
- [ ] Configure Open Graph.
- [ ] Configure a sitemap.
- [ ] Configure RSS.
- [ ] Configure canonical URLs.
- [ ] Implement structured data.
- [ ] Validate indexing.
- [ ] Define a multichannel distribution strategy.

## Phase 8 — Security and Quality

- [ ] Validate dependencies.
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

## Next Action

Initialize Astro and complete the first working deployment
through GitHub Actions and GitHub Pages.

## Maintenance Policy

- Record architectural decisions as ADRs.
- Keep `AGENTS.md` up to date.
- Update the roadmap at the end of each phase.
- Consume the official brand definitions.
- Avoid duplicating design tokens.
- Avoid unnecessary dependencies and infrastructure.
