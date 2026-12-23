# CyberPapayas · GitHub Pages

<!-- cyberpapayas:begin revision=0.1.0 -->
Write agent instructions in English. Respond to the user in Spanish.

> Documentation explains. Instructions guide. Skills define judgment. Code defines execution. Context carries only what matters.
>
> Share principles universally. Distribute capabilities selectively. Load context progressively.

- Design for people. Keep the main workflow usable from a terminal without an agent.
- Use code for deterministic work. Prefer existing commands and zero model calls
  for mechanical production and verification.
- Treat context as limited. Start with summaries and inspect relevant evidence on demand.
- Make automation understandable and replaceable. Explain inputs, outputs and failures.
- Justify new layers with an observed problem, a gap and a measurable improvement.
- Preserve others' work. Record scope, progress and verification in the local tracker.
- Keep proposals distinct from approved decisions. Obtain explicit authorization
  before committing, pushing or publishing.
<!-- cyberpapayas:end -->

## Work and planning

- Track site tasks in Beads. Start with `bd prime`, use `bd ready` to find
  available tasks and `bd show <id>` for details. Save verified findings useful
  to future sessions with `bd remember`.
- Consult [ROADMAP.md](ROADMAP.md) for decisions, priorities and technical debt.
  If the user has not decided how to handle a proposed improvement or debt,
  ask whether to record it, implement it now or discard it. Follow an existing
  decision. Mark debt complete on the roadmap once implemented and confirmed
  satisfactory by the user.
- This repository owns the [diagnostic flow](docs/diagnostic-flow.md) and its
  Astro UI. Follow the [development plan](ROADMAP.md#diagnostic-development-plan).
  Obtain explicit approval before implementing each MVP or integrating a CDDC
  distribution. Do not edit `knowledge` as part of site work.

## Implementation and delivery

- Limit the diff to the request. Use Node.js 24, the lockfile and static Astro.
  See [README.md](README.md) for commands.
- Load relevant [site skills](.agents/skills). For brand decisions, consult
  specific files in `node_modules/@cyberpapayas/brand`. Use `../brand` only to
  synchronize, investigate discrepancies or retrieve a missing asset.
- Design and validate mobile first. Run `npm run build` for site changes.
  For visual changes also check desktop, keyboard access, contrast and overflow.
- Protect personal data and secrets in this public repository. Preserve credits
  and licenses. Verify sources and human review before editorial publication.
  Domain changes require an explicit request. Report checks and outstanding work.
