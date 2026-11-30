---
id: a0004
type: adr
title: Link specs to milestones
status: accepted
created: 2026-11-30
updated: 2026-11-30
links:
  sources:
    - https://github.com/AIDDbot/AIDDbot/blob/8394828b0692f5c266c8f5ecc6d52b5074b0b585/docs/process/documentation-catalog.md#decisions
  related:
    - document-writing
    - roadmap
  supersedes: []
---

# Link specs to milestones

## Context and Problem Statement

Catalog decision 61 linked specs to the roadmap milestones they advance. A spec needs to retain the milestone it was written for. Maintenance can involve work that advances no product milestone.

## Considered Options

- Record the association only in the roadmap.
- Require a milestone in the metadata of every spec.
- Keep the association in the spec and make it optional for maintenance and refactors.

## Decision Outcome

Use the [spec's milestone field](https://github.com/AIDDbot/AIDDbot/blob/7e4e528b8bc8de1bed586a4ef5feb693e2ec010e/docs/process/documentation-catalog.md#spec) to record the association. Set it when the spec is created. A `feat` or `fix` spec requires a milestone. A `chore` or `refactor` spec can omit it. A later change to the field is an exception.

### Consequences

- The spec keeps one source for its milestone link when the roadmap evolves.
- Roadmap milestones use the codes `M0` to `M9` in roadmap order. Maintenance and refactors can have specs without a milestone assignment.
