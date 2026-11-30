---
id: a0001
type: adr
title: Use two work loops
status: accepted
created: 2026-11-30
updated: 2026-11-30
links:
  sources:
    - s0003
  related:
    - lifecycle
    - change-flow
  supersedes: []
---

# Use two work loops

## Context and Problem Statement

Intent decisions 3 and 8 separated work on a whole project from work on one change. The former model mixed both levels in the phase names, the document columns, and the explorer map. It also showed a path from Verification to Release that made each change look like a release.

## Considered Options

- Keep the change steps as phases of the project.
- Give the project and each change their own loop.

## Decision Outcome

Use the [project loop](../../product/lifecycle.md#lifecycle-phases) for Foundation, Development, Release, and Maintenance. Use the [change loop](https://github.com/AIDDbot/AIDDbot/blob/7e4e528b8bc8de1bed586a4ef5feb693e2ec010e/docs/process/documentation-catalog.md#change-flow) inside Development for Analysis, Design, Implementation, Verification, and Close. Each level has its own names and document outputs.

### Consequences

- The process and explorer show where each kind of work happens. Maintenance feeds new changes back into Development.
- Changes share durable knowledge through the project brain. Release groups closed changes into one version.
