---
id: a0005
type: adr
title: Manage project knowledge as a pillar
status: accepted
created: 2026-11-30
updated: 2026-11-30
links:
  sources: []
  related:
    - intent
    - knowledge-wiki
    - lifecycle
    - a0001
    - a0002
  supersedes: []
---

# Manage project knowledge as a pillar

## Context and Problem Statement

The purpose of AIDDbot named the coordination of AI work, standards, and visible decisions. Documentation was only a means for the change flow. But most of the product is documentation: the project brain, the wiki, the explorer, the templates, the journal, and the ADRs. The brain also grows between changes. Projects that adopt AIDDbot bring documents that no change wrote.

The wiki operations (ingest, answer, review) acted on the wiki only. They were prose, with no split between scripts and skills.

## Considered Options

- Keep documentation as a means of the change flow. Documents change only inside the steps of a change.
- Add documentation as one more point of the purpose.
- Make knowledge management a pillar at the same level as work management, with its own loop.

## Decision Outcome

AIDDbot has [two pillars](../../product/intent.md#purpose) at the same level:

- **Knowledge management.** Create, organize, keep current, and give access to the whole project brain, for people and agents.
- **Work management.** Take each change through the lifecycle, with verification.

The knowledge pillar covers the whole project brain, including documents that existed before AIDDbot. It has its own [knowledge loop](../../process/knowledge-wiki.md#knowledge-loop): Ingest, Organize, Query, and Audit. The loop runs inside and outside changes. The change loop uses it: Analysis and Design query the brain, and Close ingests and organizes what the change teaches.

The fourth step is Audit, not Review, because the glossary keeps [Review](../../product/glossary.md#review) for the check of a diff.

### Consequences

- Knowledge skills belong in AIDDbot even when no change uses them, such as a skill that finds stale documents.
- Organize holds the deterministic part of the loop: `META`, index entries, and links. Scripts can do it. The split between scripts and skills is still pending.
- Knowledge does not age between changes, because Audit runs on demand or on a schedule.
- The project loop and the change loop stay as in [a0001](a0001-use-two-work-loops.md). The knowledge loop is not a work loop.
