---
id: a0002
type: adr
title: Separate the project brain and wiki
status: accepted
created: 2026-11-30
updated: 2026-11-30
links:
  sources:
    - s0007
  related:
    - knowledge-wiki
  supersedes: []
---

# Separate the project brain and wiki

## Context and Problem Statement

Intent decision 16 and catalog decision 62 distinguish original project documents from the agent map. The project brain grows beyond what one person or agent can read in one session. A map helps readers find the original source for each fact.

## Considered Options

- Treat the original documents and the agent summaries as one wiki.
- Keep original documents in the project brain and use the wiki to map them.

## Decision Outcome

Keep the [project brain](../../process/knowledge-wiki.md#model) as the home of original documentation. People own those sources. Agents write indexes and summaries in the wiki from the brain and code. The wiki links each fact back to its source.

### Consequences

- Each fact has one original home. Agents can rebuild the wiki from its sources.
- When an original document changes, agents check its wiki links and summaries for stale claims.
