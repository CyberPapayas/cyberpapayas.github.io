# From profile to personal protection plan

**Proposed diagnostic flow · 2026-12-21**

This is a proposed CyberPapayas journey through the [CDDC domain model](https://github.com/Civil-Digital-Defense-Commons/knowledge/blob/main/proposals/domain-model.md).
The order of the questions does not define the ontology. CDDC supplies reusable
concepts and documented relationships. The application suggests choices,
collects answers, calculates scores, and presents recommendations.
See the [roadmap](../ROADMAP.md#diagnostic-development-plan) for
the development plan and acceptance criteria.

## Eight steps

```mermaid
flowchart TD
    P["01. Profile"] --> A["02. Activities"]
    A --> B["03. Assets"]
    B --> V["04. 2D attack surface"]
    V --> T["05. Threats"]
    T --> W["06. Weaknesses"]
    W --> R["07. 3D risk surface"]
    R --> C["08. Protection plan"]
```

Suggestions are editable. A profile never confirms an activity or a threat.
Allow people to go back, revise answers, and see which later suggestions
changed. Keep personal answers and assessments out of the published graph.

### 01. Profile · `CDP`

**Who am I?**

Choose one or more profiles, or go straight to activities.

**Output:** Optional profile selections.

### 02. Activities · `CDAC` `CDX`

**What do I do?**

Review activities suggested through `associatedWithActivity`. Add others
from the full list and describe relevant circumstances.

**Output:** Confirmed activities and contexts.

### 03. Assets · `CDA`

**What do I need to protect?**

Review assets linked to those activities through `involvesAsset`. Show each
asset once, even if several activities use it. Allow additions and removals.

**Output:** Confirmed assets.

### 04. Attack surface · `CDA` `CDAV` (proposed)

**Through which channels could my assets be reached?**

Show confirmed assets as columns and possible routes of interaction as rows.
**CDAV** (Civil Digital Attack Vector) is a working label for these routes.
Explain each documented pair and ask whether it applies.

Start unconfirmed. Offer **applies**, **does not apply**, and **unsure**.
Label undocumented pairs **No mapping yet** rather than assuming they are safe.

**Walkthrough:** A reporter confirms “Publish updates” and selects email.
For *Email account × Physical access*, ask “Can you open this mailbox on a
device someone else can physically access?” A yes confirms a relevant route.
Whether the inbox requires another check belongs to step 6.

**Output:** A personalized 2D attack surface, without risk scores or attack paths.

### 05. Threats · `CDT` `CDX` `CDTA` `CDAP`

**What could happen?**

Use confirmed assets, applicable routes, and context to suggest situations.
Let people identify actors of concern or explore how an event could happen.
Include accidental events such as loss of a recording.

**Output:** Relevant threats and any actors of concern.

### 06. Weaknesses · `CDW`

**What could make that easier or worse?**

Ask about observable conditions once per relevant scope. Keep basic checks
available even if the person cannot name an actor or threat.

**Output:** Conditions marked present, absent, or unknown, plus unanswered checks.

### 07. Risk · `CDRS` `CDI`

**How likely is each situation, and how serious would it be?**

Rate likelihood and severity separately from 1 to 5. Show their product
(1–25) as a prioritization score, not a measured probability. Keep an
incomplete assessment unrated. Plot **X = asset**, **Y = estimated risk**,
**Z = vector**. Provide a table with each individual assessment.

**Output:** A 3D risk surface and a table of individual scenario ratings.

### 08. Protection plan · `CDC` `CDIR`

**What can I do now or after an incident?**

Present prevention and incident response separately. Use time, budget, and
technical experience as application filters. Explain prerequisites and
trade-offs between alternatives, including [authentication options](https://github.com/Civil-Digital-Defense-Commons/knowledge/blob/main/proposals/domain-model.md#choosing-a-countermeasure).

**Output:** A personal plan with preventive actions and incident response guidance.
