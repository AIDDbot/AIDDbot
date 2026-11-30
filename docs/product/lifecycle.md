---
id: lifecycle
type: page
title: AIDDbot Lifecycle
status: draft
created: 2026-11-30
updated: 2026-11-30
links:
  sources:
    - https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle
    - https://arxiv.org/html/2609.24348v1
    - https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html
  related:
    - intent
    - glossary
    - documentation-catalog
    - a0001
  supersedes: []
---

# AIDDbot Lifecycle

## Lifecycle phases

AIDDbot covers four [lifecycle phases](glossary.md#lifecycle-phase). Each phase has a one-word name. Work happens in two loops:

- **Project loop:** the four phases of the whole [project](glossary.md#project). They are [project level](glossary.md#project-level).
- **Change loop:** the five steps of one [change](glossary.md#change), inside Development. They are [change level](glossary.md#change-level). See the [change flow](../process/documentation-catalog.md#change-flow).

These two loops are the [work management](glossary.md#work-management) pillar. The [knowledge loop](../process/knowledge-wiki.md#knowledge-loop) of the other pillar keeps the project brain current. Analysis and Design query the brain, and Close ingests and organizes what the change teaches. [Pillars](intent.md#purpose)

| # | Phase | Work | Uses | Produces |
| --- | --- | --- | --- | --- |
| 0 | Foundation | Prepare the [project set](../process/documentation-catalog.md#project-set), its [quality checks](../process/documentation-catalog.md#quality-checks) and [review gates](../process/documentation-catalog.md#review-gates), and the [knowledge wiki](../process/knowledge-wiki.md#model). | — | `agents`, `readme`, `glossary`, `wiki-page` |
| 1 | Development | Take changes with a spec through Analysis, Design, Implementation, Verification, and Close. [Change flow](../process/documentation-catalog.md#change-flow) Check [routine maintenance](../process/documentation-catalog.md#routine-maintenance) directly. | — | — |
| 2 | Release | Group the closed changes into one version. Turn the `Unreleased` section of the `changelog` into the version, check readiness, and support deploy and rollback. | `changelog` | `changelog` |
| 3 | Maintenance | Investigate incidents, update dependencies, and turn recurring issues into new changes. | — | — |

- **Uses** and **Produces** hold document IDs from the [document catalog](../process/documentation-catalog.md#document-catalog), in backticks. Other text is plain. The change flow lists the documents of each change. Both tables use the same columns so the explorer can read them with the same code.
- **Phase and step.** A phase is project level. A step is change level. Each name is used once.
- **Decision.** See the [reasons for the two work loops](../technology/adr/a0001-use-two-work-loops.md).
- **Project brain.** Foundation creates the first living documents of the [project brain](glossary.md#project-brain). Analysis and Design read the relevant sources. Changes add documents to the brain, and Close updates the living ones.
- **From Close to Release.** Close writes an entry in the `Unreleased` section of the `changelog`. Many changes close before one release. Release reads the `changelog` and makes the version.
- **Problem, solution, verification.** Analysis works on the [problem](glossary.md#problem). Design and Implementation build the [solution](glossary.md#solution). Verification gives the [verification](glossary.md#verification).
- **Feedback.** Maintenance starts new changes in Development: incidents, technical debt, and findings.
- **Explorer.** The [knowledge explorer](glossary.md#knowledge-explorer) reads this table. Keep its anchor and its columns. The row that links to the change flow is the phase that holds the steps. [Page rules](../process/knowledge-wiki.md#page-rules)
- **Skills.** The first skills cover Foundation, the steps of one change, and the [knowledge loop](../process/knowledge-wiki.md#knowledge-loop). Release and Maintenance skills come later. See the [roadmap](../../ROADMAP.md).

The phases follow current AI SDLC methods: most start with a foundation step and loop back from operation to development. [AWS AI-DLC](https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle), [AI-SDLC (arXiv)](https://arxiv.org/html/2609.24348v1), [Böckeler on SDD tools](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html)
