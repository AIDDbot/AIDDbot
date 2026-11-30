---
id: index
type: wiki-page
title: AIDDbot Wiki Index
status: draft
created: 2026-11-24
updated: 2026-11-30
links:
  sources: []
  related: []
  supersedes: []
---

# AIDDbot Wiki

Agent map of the AIDDbot project brain. Open the original documents for project facts. [Wiki rules](../process/knowledge-wiki.md)

Each kind has a folder under `docs/`. The roadmap and other standard documents keep their root paths. [Repository layout](../technology/scaffolding.md#layout)

## Process

- [Agent instructions](../../AGENTS.md) — repository rules and commands
- [Change flow](../process/change-flow.md) — approvals, impact levels, checks, and review gates
- [Document types](../process/document-types.md) — project set, scope, level, kind, and the catalog with paths
- [Document writing](../process/document-writing.md) — writing style, metadata, and standards
- [Knowledge wiki](../process/knowledge-wiki.md) — knowledge management pillar: wiki model, rules, and knowledge loop
- [AIDDbot CLI](../process/aiddbot-cli.md) — shared command and script contract
- [Dogfooding](../process/dogfooding.md) — rules, how to use the roadmap, and findings
- [Notepad](../process/NOTEPAD.txt) — current session handoff

## Product

- [README](../../README.md) — project overview
- [Intent](../product/intent.md) — purpose and its two pillars, engineering foundations, shared core, and inclusion criteria
- [Lifecycle](../product/lifecycle.md) — phases and the two work loops
- [Building blocks](../product/building-blocks.md) — roles, relations, and document templates
- [Glossary](../product/glossary.md) — shared terms
- [Roadmap](../../ROADMAP.md) — product milestones, outcomes, tasks, and future ideas
- [Journal](../process/document-writing.md#session-journal) — daily entries for past changes in `docs/product/journal/`
- [Changelog](../../CHANGELOG.md) — notable changes
- [License](../../LICENSE) — terms for using AIDDbot

### Specs and change documents

- [s0001 spec](../product/specs/s0001-build-aiddbot-wiki/s0001.spec.md) — build the wiki
- [s0002 spec](../product/specs/s0002-web-knowledge-explorer/s0002.spec.md) — build the knowledge explorer
- [s0002 review](../product/specs/s0002-web-knowledge-explorer/s0002.review.md)
- [s0003 spec](../product/specs/s0003-two-loop-lifecycle/s0003.spec.md) — define the project and change loops
- [s0003 review](../product/specs/s0003-two-loop-lifecycle/s0003.review.md)
- [s0003 lifecycle scenarios](../product/specs/s0003-two-loop-lifecycle/s0003-US1.feature)
- [s0003 explorer scenarios](../product/specs/s0003-two-loop-lifecycle/s0003-US2.feature)
- [s0004 spec](../product/specs/s0004-naming-review/s0004.spec.md) — align names and Analysis inputs
- [s0004 review](../product/specs/s0004-naming-review/s0004.review.md)
- [s0005 spec](../product/specs/s0005-layered-maps/s0005.spec.md) — layer the explorer maps
- [s0005 overview scenarios](../product/specs/s0005-layered-maps/s0005-US1.feature)
- [s0005 detail map scenarios](../product/specs/s0005-layered-maps/s0005-US2.feature)
- [s0005 element page scenarios](../product/specs/s0005-layered-maps/s0005-US3.feature)
- [s0006 spec](../product/specs/s0006-publish-knowledge-explorer/s0006.spec.md) — publish the explorer
- [s0007 spec](../product/specs/s0007-separate-brain-and-wiki/s0007.spec.md) — separate the project brain and the wiki
- [s0008 spec](../product/specs/s0008-folders-by-kind/s0008.spec.md) — group every brain document in a kind folder
- [s0009 spec](../product/specs/s0009-session-journal/s0009.spec.md) — keep a session journal
- [s0010 spec](../product/specs/s0010-short-intent-and-adrs/s0010.spec.md) — split the intent and move decisions to ADRs
- [s0011 spec](../product/specs/s0011-split-the-catalog/s0011.spec.md) — split the documentation catalog
- [s0012 spec](../product/specs/s0012-catalog-scope-level-path/s0012.spec.md) — describe each document type by scope, level, kind, and path
- [s0013 spec](../product/specs/s0013-document-catalog/s0013.spec.md) — simplify document types and share the brain index
- [s0013 catalog scenarios](../product/specs/s0013-document-catalog/s0013-US1.feature)
- [s0013 scope scenarios](../product/specs/s0013-document-catalog/s0013-US2.feature)
- [s0013 index scenarios](../product/specs/s0013-document-catalog/s0013-US3.feature)

## Technology

- [Design system](../../DESIGN.md) — colors, fonts, and diagrams
- [Scaffolding](../technology/scaffolding.md) — repository layout and distribution
- [CLI development](../technology/cli-development.md) — runtime, packaging, and local tests
- [Explorer development](../technology/explorer-development.md) — commands, tables, and site rules

### Architecture decision records

- [a0001](../technology/adr/a0001-use-two-work-loops.md) — use two work loops
- [a0002](../technology/adr/a0002-separate-the-project-brain-and-wiki.md) — separate the project brain and wiki
- [a0003](../technology/adr/a0003-keep-end-to-end-test-authorship-independent.md) — keep end-to-end test authorship independent
- [a0004](../technology/adr/a0004-link-specs-to-milestones.md) — link specs to milestones
- [a0005](../technology/adr/a0005-manage-knowledge-as-a-pillar.md) — manage project knowledge as a pillar
