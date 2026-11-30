---
id: document-types
title: AIDDbot Document Types
status: draft
created: 2026-11-30
updated: 2026-11-30
links:
  sources: []
  related:
    - change-flow
    - document-writing
    - knowledge-wiki
  supersedes: []
---

# AIDDbot Document Types

## Principles

1. **Fewer documents, more sections.** If content always travels with another document, it is a section of that document.
2. **Only what the work uses now.** Add a document type when the process or a skill needs it.
3. **Documents only.** The catalog covers the texts that people and agents use. Code, tests, and check reports are outputs of the change flow.
4. **Two scopes.** A type belongs to the project or to a change.
5. **Choose optional types individually.** Each team adopts the documents its work needs.

## Project set

Foundation prepares the project instructions in `AGENTS.md` and the [shared brain index](knowledge-wiki.md#indexmd). Teams can set their own [review gates](change-flow.md#review-gates) in `AGENTS.md`.

The [impact level](change-flow.md#impact-levels) and [change type](change-flow.md#change-types) determine the required change documents. The team can require additional optional types independently.

## Scope

- `PROJECT` belongs to the project.
- `CHANGE` belongs to one change.

## Category

- `core` supports an AIDDbot operation that requires the document when that operation applies.
- `optional` supports a project need the team can choose to address. Requiring one optional type leaves the other types optional.

## Kind

The kind is the subject of a document.

- [Process](../product/glossary.md#process): how the team works.
- [Product](../product/glossary.md#product-documentation): what the team builds and why.
- [Technology](../product/glossary.md#technology): how the team builds the product.

Ordinary sources go in the folder of their subject. Keep the spec and all its change documents under Product, including specs that change AIDDbot's own process. The [scaffolding layout](../technology/scaffolding.md#layout) shows the folders.

## Document catalog

The `Path` column gives the file of each type. The [document IDs](document-writing.md#document-ids-and-file-names) explain the placeholders. The [standards](document-writing.md#standards) table shows the standards that each type uses.

| ID | Scope | Category | Kind | Path | Description | When to use |
| --- | --- | --- | --- | --- | --- | --- |
| `agents` | `PROJECT` | `core` | Process | `AGENTS.md` | Project instructions supply the commands and conventions agents use to run project checks. | Set up the project and update when commands or conventions change. |
| `readme` | `PROJECT` | `optional` | Product | `README.md` | Project overview and setup instructions. | Help readers get started. |
| `changelog` | `PROJECT` | `core` | Product | `CHANGELOG.md` | Versioned history of notable changes that Release uses to prepare releases. | Record a change that matters to users. [Changelog](document-writing.md#changelog) |
| `glossary` | `PROJECT` | `optional` | Product | `docs/product/glossary.md` | Shared terms for people, agents, documents, and code. | Define terms that need a shared meaning. |
| `journal` | `PROJECT` | `core` | Product | `docs/product/journal/<yyyy-mm>/<yyyy-mm-dd>.md` | Session history that Close uses to record each change and its commit. [Session journal](document-writing.md#session-journal) | Record changes at the end of a session. |
| `notepad` | `PROJECT` | `optional` | Process | `docs/process/NOTEPAD.txt` | Last session, next session, and blockers. [Session handoff](document-writing.md#session-handoff) | Hand work off between sessions. |
| `roadmap` | `PROJECT` | `optional` | Product | `ROADMAP.md` | Milestones, observable outcomes, and tasks in build order. | Coordinate work across milestones. |
| `adr` | `PROJECT` | `optional` | Technology | `docs/technology/adr/a<NNNN>-<short-slug>.md` | Records the context, options, outcome, and consequences of an architecture decision. [ADR](document-writing.md#adr) | Choose between alternatives when reversing the decision would be costly. |
| `domain-model` | `PROJECT` | `optional` | Product | `docs/product/domain-model.md` | Bounded contexts, aggregates, entities, and relations. | Describe business data and its rules. |
| `design-system` | `PROJECT` | `optional` | Technology | `DESIGN.md` | Colors, fonts, and diagram rules. | Maintain a consistent user interface or visual output. |
| `spec` | `CHANGE` | `core` | Product | `docs/product/specs/s<NNNN>-<short-slug>/s<NNNN>.spec.md` | Problem, solution, and acceptance criteria that Analysis, Design, and Verification use to define and check a change. [Spec](document-writing.md#spec) | Record an approved change that requires a spec under the impact rules. |
| `feature-file` | `CHANGE` | `core` | Product | `docs/product/specs/s<NNNN>-<short-slug>/s<NNNN>-US<n>.feature` | Scenarios that independent end-to-end verification uses to check the requirements of a feature or fix. [Spec](document-writing.md#spec) | Specify acceptance scenarios for a medium or large feature or fix. |
| `review-report` | `CHANGE` | `core` | Product | `docs/product/specs/s<NNNN>-<short-slug>/s<NNNN>.review.md` | Failed requirements, findings, and decisions that Close uses to account for open items. [Review report](document-writing.md#review-report) | Record the review of a large change, a failed requirement, or a finding. |
