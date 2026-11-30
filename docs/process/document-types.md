---
id: document-types
type: page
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
4. **Two scopes.** A project document stays current. A change document freezes when its change closes.
5. **Levels of detail.** Every project has the `essential` documents. A project chooses a higher level to keep a more detailed document system.

## Project set

Foundation prepares the `essential` documents: `agents`, `readme`, `changelog`, `glossary`, `journal`, `notepad`, and `wiki-page`. Keep project commands and conventions in `agents`. Record the project [level](#level) there. A project can also set its [review gates](change-flow.md#review-gates) there.

## Scope

- `PROJECT` belongs to the project. It stays current for the life of the project.
- `CHANGE` belongs to one change. Freeze it at `done`. A later change writes its own document.

## Level

The level of a type is the lowest level at which the document appears. Each level adds to the level below it. The level sets the minimum: every document at or below it is required, and a document above it is optional. A skill blocks completion when a required document is missing.

- A `CHANGE` document takes the [impact level](change-flow.md#impact-levels) of its change: `small`, `medium`, or `large`.
- A `PROJECT` document takes the project level:
  - `essential`: the documents that every project needs to make a safe, traceable change.
  - `standard`: plans, significant decisions, and topics that need their own document.
  - `complete`: the domain model and the design system.
- A document that depends on the kind of project says "if it applies" in its purpose. It applies at its level only when its condition is true.

## Kind

The kind is the subject of a document.

- [Process](../product/glossary.md#process): how the team works.
- [Product](../product/glossary.md#product-documentation): what the team builds and why.
- [Technology](../product/glossary.md#technology): how the team builds the product.

Wiki pages have no kind, because the wiki is not part of the brain. A page goes in the folder of its subject; the catalog lists it under Process. Keep the spec and all its change documents under Product, including specs that change AIDDbot's own process. The [scaffolding layout](../technology/scaffolding.md#layout) shows the folders.

## Document catalog

The `Path` column gives the file of each type. The [document IDs](document-writing.md#document-ids-and-file-names) explain the placeholders.

| ID | Document | Scope | Level | Kind | Path | Standards | Purpose |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `agents` | Agent instructions | `PROJECT` | `essential` | Process | `AGENTS.md` | — | Project context, commands, conventions, and rules for agents. [AGENTS.md format](https://agents.md/) |
| `readme` | README | `PROJECT` | `essential` | Product | `README.md` | — | Understand the project, set it up, and make a first change. |
| `changelog` | Changelog | `PROJECT` | `essential` | Product | `CHANGELOG.md` | `KEEPACL`, `SEMVER`, `CONVCOMMIT` | Versioned history of notable changes. |
| `glossary` | Glossary | `PROJECT` | `essential` | Product | `docs/product/glossary.md` | `META` | Shared terms for people, agents, documents, and code. |
| `journal` | Journal | `PROJECT` | `essential` | Product | `docs/product/journal/<yyyy-mm>/<yyyy-mm-dd>.md` | `META` | The context of each change and a link to its commit. [Session journal](document-writing.md#session-journal) |
| `notepad` | Notepad | `PROJECT` | `essential` | Process | `docs/process/NOTEPAD.txt` | — | Last session, next session, and blockers. [Session handoff](document-writing.md#session-handoff) |
| `wiki-page` | Knowledge wiki page | `PROJECT` | `essential` | — | `docs/wiki/<topic>.md` | `LLMWIKI`, `META` | An index or summary that agents write from the project brain and code. The `essential` level has only the index. Add other pages when agents need them. [Knowledge wiki](knowledge-wiki.md) |
| `roadmap` | Roadmap | `PROJECT` | `standard` | Product | `ROADMAP.md` | `META` | Milestones in build order with observable outcomes and tasks. A completed milestone can link to its release. |
| `adr` | Architecture decision record | `PROJECT` | `standard` | Technology | `docs/technology/adr/a<NNNN>-<short-slug>.md` | `MADR`, `META` | Context, options, outcome, and consequences of one significant, hard-to-reverse decision. [ADR](document-writing.md#adr) |
| `page` | Page | `PROJECT` | `standard` | Process | `docs/<kind>/<topic>.md` | `META` | One topic. People own it. Agents and skills can help write it. |
| `domain-model` | Domain model | `PROJECT` | `complete` | Product | `docs/product/domain-model.md` | `DDD`, `MERMAID`, `META` | Bounded contexts, aggregates, entities, and relations. Use the glossary terms. If the project has business data. |
| `design-system` | Design system | `PROJECT` | `complete` | Technology | `DESIGN.md` | — | Colors, fonts, and diagram rules, in the [DESIGN.md format](https://github.com/google-labs-code/design.md/blob/0.4.0/docs/spec.md). If the project has a user interface or visual outputs. |
| `spec` | Change specification | `CHANGE` | `small` | Product | `docs/product/specs/s<NNNN>-<short-slug>/s<NNNN>.spec.md` | `USERSTORY`, `EARS`, `MERMAID`, `META` | Problem, solution, and verification of one change. [Spec](document-writing.md#spec) |
| `feature-file` | Feature file | `CHANGE` | `medium` | Product | `docs/product/specs/s<NNNN>-<short-slug>/s<NNNN>-US<n>.feature` | `GHERKIN` | Scenarios of one user story. Implementation uses them to write end-to-end tests. If the change is a feature or a fix. |
| `review-report` | Review report | `CHANGE` | `large` | Product | `docs/product/specs/s<NNNN>-<short-slug>/s<NNNN>.review.md` | `META` | Failed requirements, findings, and decisions that need human approval. Also at a lower level when a requirement fails or the change has findings. |
