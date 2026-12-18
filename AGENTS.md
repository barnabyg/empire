## Agent skills

### Issue tracker

Track issues and specs in GitHub Issues for `barnabyg/empire`. See `docs/agents/issue-tracker.md`.

### Stage reviews

Follow the stages in [Empire specification #1](https://github.com/barnabyg/empire/issues/1). Each stage has one review issue. Use native GitHub sub-issues and blocking relationships.

- Before starting a ticket, check its open blockers. The `ready-for-agent` label alone does not authorise starting blocked work. Independent tickets within the current stage may run in parallel.
- Keep the review blocked by every implementation ticket in its stage. Make that review a direct blocker of every implementation ticket in the next stage, alongside its technical dependencies. Obtain explicit user agreement for any work ahead of a gate.
- At each handoff, record the build, scenario, launch instructions, expected and observed results, player feedback and limitations. Distinguish measured behaviour from assumptions and identify missing playtests.
- Once the stage's work is complete, play or inspect the deliverable against the stage goals. Report what worked, what was confusing, what changed and which assumptions failed.
- Review every remaining implementation and review issue. List each by number with a reason to retain, amend, split, merge, defer or remove it. Propose missing work, revised acceptance criteria, dependencies and priorities where needed.
- Post findings and a progression recommendation on the review issue. Obtain explicit user approval before substantive plan changes or closing the gate. If further work is needed, keep the gate open and link the agreed prerequisites.
- Apply approved updates to the design, specification, tickets and dependencies. Record significant architectural decisions in the domain docs. Check for cycles, missing gates and unintended unblocked work. Post the resolution before closing the review, then verify which tickets can start.
- At the final review, record supported performance limits, outstanding risks and agreed follow-ups, even if there are no remaining tickets. Closing a review does not automatically close the parent specification.

### Triage labels

Use the five default triage labels. See `docs/agents/triage-labels.md`.

### Domain docs

Use a single context with `GLOSSARY.md` and `docs/adr/`. See `docs/agents/domain.md`.
