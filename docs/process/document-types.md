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

- **P2.** Rename the `Life` column to `Scope`, with the values `PROJECT` and `CHANGE` instead of `LIVE` and `CHG`. The real axis is what the document belongs to: the project or one change. The new names match the project loop and the change loop of the [lifecycle](../product/lifecycle.md), and they fit the ADR and the journal, which are not edited but belong to the project. Rejected: `LIVING` / `FROZEN` and `EVERGREEN` / `SNAPSHOT`, because they describe how a document ages, and the ADR and the journal do not fit. Impact: the [explorer brain contract](../technology/explorer-development.md#brain-contract) and the explorer code, the glossary, the `doc close` command in the [AIDDbot CLI](aiddbot-cli.md), the wiki, and principle 4 of this page.
- **P3.** Replace the `Relevance` column with a `Level` column: the lowest level at which the document appears. Each level adds to the level below it. The level sets the minimum: every document at or below it is required, and a document above it is optional. `MUST`, `SHOULD`, and `COULD` go away.
  - A `CHANGE` document takes an [impact level](change-flow.md#impact-levels): `spec` from `small`, `feature-file` from `medium`, `review-report` from `large`.
  - A `PROJECT` document takes a new project level: `essential`, `standard`, or `complete`. The project records its level in `agents`.

    | Level | Adds |
    | --- | --- |
    | `essential` | `agents`, `readme`, `changelog`, `glossary`, `journal`, `wiki-page`, `notepad` |
    | `standard` | `roadmap`, `adr`, `page` |
    | `complete` | `domain-model` and `design-system`, if they apply |

  - `wiki-page` is `essential` because the wiki index is the entry point for agents and part of the [knowledge management](knowledge-wiki.md) pillar. At that level only the index exists. Rule W6 adds other wiki pages when agents need them, at any level.
  - `notepad` is `essential` because most work with agents crosses sessions, and the notepad costs little.
  - `roadmap` is `standard`. An `essential` project gets its work from requests or an issue tracker, and each spec starts from a request. A roadmap with one milestone repeats that list. This rejects the earlier proposal P1, which made the roadmap required from Foundation.
  - `adr` is `standard`. In an `essential` project the journal keeps the reasons for decisions. From `standard`, each significant, hard-to-reverse decision gets an ADR.
  - `page` is `standard`. In an `essential` project, topics fit in the README and `agents`.
  - `domain-model` is `complete`, if the project has business data. In lower levels the glossary gives the terms. The model adds entities and relations.
  - `design-system` is `complete`, if the project has a user interface or visual outputs.
  - A document that depends on the kind of project gets a short "if it applies" note in its purpose. It gets no field of its own.
  - Why: a free condition per document makes the field hard to read and to check. Two ladders with closed values show that a README and a domain model, or a spec and a review report, belong to different levels of detail. A project can then choose a lighter or a more detailed document system.
  - Rejected: relevance as frequency, because `MUST`, `SHOULD`, and `COULD` are words of obligation; a separate `When` column, because its values have no closed domain; one ladder for both scopes, because it repeats the impact levels with other words; a binary core and optional split, because it does not grade the detail; an exact level, because a project like AIDDbot keeps a design system without a domain model.
  - Impact: the explorer brain contract and code, the [change flow](change-flow.md) (impact levels and phase documents), Foundation in the [lifecycle](../product/lifecycle.md) (adds `notepad`), the project set and principle 5 of this page (add `wiki-page` and `notepad`), the `agents` template, and the glossary.
