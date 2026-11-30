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
4. **Two lives.** A living document stays current. A change document freezes when its change closes.
5. **A minimal set.** Every project has agent instructions, a README, a changelog, a glossary, and a journal. Other documents have a condition.

## Project set

Foundation prepares `agents`, `readme`, `changelog`, `glossary`, and `journal`. Keep project commands and conventions in `agents`. A project can also set its [review gates](change-flow.md#review-gates) there.

## Life

- `LIVE` stays current for the life of the project.
- `CHG` covers one change. Freeze it at `done`. A later change writes its own document.

## Relevance

- `MUST` is required when its condition applies. A skill blocks completion when a required document is missing.
- `SHOULD` is expected. Record the reason if you skip it.
- `COULD` is optional when its condition applies.

## Document catalog

| ID | Document | Life | Relevance | Standards | Purpose |
| --- | --- | --- | --- | --- | --- |
| `readme` | README | `LIVE` | `MUST` | — | Understand the project, set it up, and make a first change. |
| `glossary` | Glossary | `LIVE` | `MUST` | `META` | Shared terms for people, agents, documents, and code. |
| `page` | Page | `LIVE` | `COULD` when a topic needs its own document | `META` | One topic. People own it. Agents and skills can help write it. |
| `wiki-page` | Knowledge wiki page | `LIVE` | `SHOULD` | `LLMWIKI`, `META` | An index or summary that agents write from the project brain and code. [Knowledge wiki](knowledge-wiki.md) |
| `agents` | Agent instructions | `LIVE` | `MUST` | — | Project context, commands, conventions, and rules for agents. [AGENTS.md format](https://agents.md/) |
| `roadmap` | Roadmap | `LIVE` | `COULD` when work spans several milestones | `META` | Milestones in build order with observable outcomes and tasks. A completed milestone can link to its release. |
| `notepad` | Notepad | `LIVE` | `COULD` when work is handed off across sessions | — | Last session, next session, and blockers. [Session handoff](document-writing.md#session-handoff) |
| `journal` | Journal | `LIVE` | `MUST` | `META` | The context of each change and a link to its commit. [Session journal](document-writing.md#session-journal) |
| `spec` | Change specification | `CHG` | `MUST` for changes that follow the change flow | `USERSTORY`, `EARS`, `MERMAID`, `META` | Problem, solution, and verification of one change. [Spec](document-writing.md#spec) |
| `feature-file` | Feature file | `CHG` | `MUST` in a medium or large feature or fix | `GHERKIN` | Scenarios of one user story. Implementation uses them to write end-to-end tests. |
| `adr` | Architecture decision record | `LIVE` | `MUST` for a significant, hard-to-reverse decision | `MADR`, `META` | Context, options, outcome, and consequences of one decision. [ADR](document-writing.md#adr) |
| `domain-model` | Domain model | `LIVE` | `SHOULD` when the project has business data | `DDD`, `MERMAID`, `META` | Bounded contexts, aggregates, entities, and relations. Use the glossary terms. |
| `design-system` | Design system | `LIVE` | `COULD` with a user interface or visual outputs | — | Colors, fonts, and diagram rules. AIDDbot uses the [DESIGN.md format](https://github.com/google-labs-code/design.md/blob/0.4.0/docs/spec.md) in [DESIGN.md](../../DESIGN.md). |
| `review-report` | Review report | `CHG` | `MUST` in a large change or when a requirement fails or the change has findings | `META` | Failed requirements, findings, and decisions that need human approval. |
| `changelog` | Changelog | `LIVE` | `MUST` | `KEEPACL`, `SEMVER`, `CONVCOMMIT` | Versioned history of notable changes. |

## Document folders

The folder shows the kind of its subject. The [scaffolding layout](../technology/scaffolding.md#layout) sets fixed paths, including the root files. The `page` type groups process guidance. A page file goes in the folder of its subject. Wiki pages go in `docs/wiki/` and take their kind from their subject.

| Kind | Folder | Document types |
| --- | --- | --- |
| [Process](../product/glossary.md#process) | `docs/process/` | `agents`, `notepad`, `page` |
| [Product](../product/glossary.md#product-documentation) | `docs/product/` | `readme`, `glossary`, `roadmap`, `domain-model`, `changelog`, `journal`, `spec`, `feature-file`, `review-report` |
| [Technology](../product/glossary.md#technology) | `docs/technology/` | `design-system`, `adr` |

Keep the spec and all its change documents under Product, including specs that change AIDDbot's own process.

## Pending

- **P1.** Make the roadmap required for every project from Foundation, even with one milestone.
