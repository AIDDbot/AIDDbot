---
id: building-blocks
type: topic
title: AIDDbot Building Blocks
status: draft
created: 2026-11-30
updated: 2026-11-30
links:
  sources:
    - s0010
  related:
    - intent
    - glossary
    - knowledge-wiki
    - design-system
  supersedes: []
---

# AIDDbot Building Blocks

## Building blocks

| Block | Role | Relations |
| --- | --- | --- |
| **Skills** | Run development activities and handoffs, and generate documents. Each one defines: objective, needed context, standards, deliverables, and evidence of completion. The model chooses the approach. [Skill](glossary.md#skill) | Templates, Scripts, Wiki, Foundation, Analysis, Design, Implementation, Verification, Close |
| **Templates** | Give consistent documents. Skills choose and fill them. [Document templates](#document-templates) | `spec`, `feature-file`, `review-report`, `adr` |
| **Scripts** | Do deterministic tasks (Git chores, document IDs, metadata checks). Clear inputs, outputs, and error messages. They do not depend on the project stack or build tool. Skills do not repeat their logic in prose. [Script](glossary.md#script) | Verification, Close, `spec`, `wiki-page` |
| **Wiki** | Maps the project brain and the code for agents. [Knowledge wiki](../process/knowledge-wiki.md#model) | Foundation, Close, `wiki-page`, `glossary` |
| **Distribution** | One versioned release of the skills, templates, and CLI. The [installer](glossary.md#installer) installs and updates it in a project. Only these three parts ship. [What ships](../technology/scaffolding.md#what-ships) | Skills, Templates, Scripts, Foundation |
| **Project context** | Gives repo conventions, commands, and constraints in `AGENTS.md`. Workflows use existing project tools and state their prerequisites. [Project context](glossary.md#project-context) | Foundation, `agents`, `readme` |

- **Relations** names other blocks, lifecycle phases, change steps, and document IDs in backticks.
- AIDDbot documents and diagrams follow the colors, fonts, and Mermaid rules in [DESIGN.md](../../DESIGN.md).
- The [knowledge explorer](glossary.md#knowledge-explorer) reads this table. Keep its anchor and its columns. [Wiki page rules](../process/knowledge-wiki.md#wiki-page-rules)

### Document templates

Templates give consistent documents. The first one is the spec. Each template applies the rules of the original process pages. We test it on a real change in this repository. [Dogfooding rules](../process/dogfooding.md#dogfooding-rules) [Documentation catalog](../process/document-types.md)

Each template states:

- when to use it,
- required sections and metadata (with a document ID where it applies).

Skills choose and fill the template. Scripts do the deterministic steps, such as assigning IDs or validating fields.
