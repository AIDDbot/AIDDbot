---
id: roadmap
type: roadmap
title: AIDDbot Roadmap
status: draft
created: 2026-11-24
updated: 2026-11-30
links:
  sources:
    - s0008
  related:
    - intent
  supersedes:
    - development-plan
---

# AIDDbot Roadmap

Current milestone: **M0**.

Milestone codes run from `M0` to `M9`, in order. A `feat` or `fix` spec names its milestone in `META`. [Spec](docs/process/document-writing.md#spec)

AIDDbot starts from the original documents in its [project brain](docs/process/knowledge-wiki.md#model). Each milestone builds on the previous one. We test each piece in this repository as soon as it exists. [Dogfooding](docs/process/dogfooding.md)

## Building order

| Milestone | Builds | Depends on |
| --- | --- | --- |
| M0 · Base documentation | The foundational documents and the wiki index. | The current foundational documents. |
| M1 · Lifecycle skills | The map of the lifecycle skills, and skills and templates that produce the documents of each lifecycle phase and keep the project wiki. | M0 |
| M2 · Deterministic CLI | The `aiddbot` CLI. It takes every deterministic step out of the skills. | M1 |
| M3 · Distribution and versions | A versioned release and an installer that installs and updates AIDDbot in a project. | M2 |
| M4 · Knowledge explorer for teams | A generic knowledge explorer that helps people understand any AIDDbot project. | M1, M3 |

## M0 · Base documentation

Teams can learn the AIDDbot method, find its foundational knowledge, and inspect a completed change.

At least one M0 change uses a spec written by hand, to test the spec format. [Spec-first](AGENTS.md#way-of-working)

- [x] Review each foundational document. List the gaps, overlaps, and contradictions. Fix them in their reference documents.
- [x] Build the first AIDDbot wiki with pages for the foundational documents and an index. Follow the [wiki page rules](docs/process/knowledge-wiki.md#wiki-page-rules).
- [x] Update `AGENTS.md` and the links in every document.
- [x] Check how anchor links work in [Obsidian](docs/process/knowledge-wiki.md#obsidian). Decide if the pages keep them or link to whole pages.
- [x] Define the [lifecycle phases](docs/product/lifecycle.md#lifecycle-phases), their project loop and change loop, and the structure and business terms of the [glossary](docs/product/glossary.md).
- [x] Build the web knowledge explorer: a visual site for people that reads the AIDDbot documents. Spec [`s0002`](docs/product/specs/s0002-web-knowledge-explorer/s0002.spec.md). [Explorer development](docs/technology/explorer-development.md)
- [x] Separate the project loop and the change loop, with the knowledge shelf between them. Spec [`s0003`](docs/product/specs/s0003-two-loop-lifecycle/s0003.spec.md)
- [x] Apply the naming review: project brain, `agents`, no `impl-plan`, feature files in Analysis. Spec [`s0004`](docs/product/specs/s0004-naming-review/s0004.spec.md)
- [x] Give the explorer maps in layers: an overview, a change loop map with an impact filter, a brain map, and a blocks view. Spec [`s0005`](docs/product/specs/s0005-layered-maps/s0005.spec.md)
- [x] Move the original documents into process, product, and technology folders. Keep the wiki as the agent map. Spec [`s0007`](docs/product/specs/s0007-separate-brain-and-wiki/s0007.spec.md)
- [x] Put specs and the notepad in their kind folders. Move milestone tasks to the roadmap and dogfooding rules to process. Spec [`s0008`](docs/product/specs/s0008-folders-by-kind/s0008.spec.md)
- [x] Write one change with its [spec](docs/process/document-writing.md#spec) in `docs/product/specs/s0001-<short-slug>/s0001.spec.md`, with [`META`](docs/process/document-writing.md#document-ids-and-file-names). A person approves it, and the change closes with evidence.
- [x] Split the intent into intent, lifecycle, and building blocks. Move significant decisions to ADRs and remove the decisions tables. Spec [`s0010`](docs/product/specs/s0010-short-intent-and-adrs/s0010.spec.md)
- [x] Split the documentation catalog into three sources and align the explorer with them. Spec [`s0011`](docs/product/specs/s0011-split-the-catalog/s0011.spec.md)
- [x] Simplify the document catalog and share the brain index between Markdown and the explorer. Spec [`s0013`](docs/product/specs/s0013-document-catalog/s0013.spec.md)
- [ ] Settle the pending proposals in [change flow](docs/process/change-flow.md#pending) and [document writing](docs/process/document-writing.md#pending), with the milestone completion rules. The document types proposals are settled in [`s0012`](docs/product/specs/s0012-catalog-scope-level-path/s0012.spec.md).
- [ ] Review the findings.

Done when: the original documents state the foundational knowledge with no contradictions, the wiki indexes it, and one change has closed with a spec written by hand.

## M1 · Lifecycle skills

The skills and templates support a complete change, from Analysis to Close. A real change in AIDDbot shows how the wiki captures what the closed spec teaches.

Map the skills first. Then build them in the order of the skill map. Start with the [change flow](docs/process/change-flow.md#change-flow): Analysis, Design, Implementation, Verification, and Close. Include the Foundation phase and the [knowledge loop](docs/process/knowledge-wiki.md#knowledge-loop): Ingest, Organize, Query, and Audit. Teams use them to keep the project brain and the wiki of their own projects current.

- [ ] Map the lifecycle skills. For each phase in [lifecycle phases](docs/product/lifecycle.md#lifecycle-phases) and each step of the [change flow](docs/process/change-flow.md#change-flow), state the skills, the documents that each skill produces, and the order in which we build them.
- [ ] Check that the [documentation catalog](docs/process/document-types.md) defines every document in the map.
- [ ] Write the template of each document that a skill produces, in `templates/`. Start with the spec.
- [ ] Write each skill in `skills/`, in the [Agent Skills](https://agentskills.io/specification) format.
- [ ] Use each new skill in the next change of this repository.
- [ ] In each skill, mark the deterministic steps. They are the input for M2.
- [ ] Check that no skill or template assumes one stack or language.
- [ ] Use the spec template in a real change.
- [ ] Review the findings.

Done when: a change in this repository goes through the whole change flow with the skills and templates, and its closed spec is ingested into the AIDDbot wiki with the wiki skill.

## M2 · Deterministic CLI

Teams can run routine steps, such as document validation, with consistent results across project stacks.

Follow the [AIDDbot CLI](docs/process/aiddbot-cli.md) and [CLI development](docs/technology/cli-development.md) pages.

- [ ] Turn the deterministic steps that M1 marked into CLI commands.
- [ ] Update the skills. They call the commands and do not repeat their logic in prose.
- [ ] Test the commands on fixture projects. The commands do not depend on the project stack.
- [ ] Use the CLI in the next change of this repository.
- [ ] Review the findings.

Done when: the skills of this repository call the CLI for every deterministic step, and the tests pass.

## M3 · Distribution and versions

A team can install a versioned AIDDbot release in its own repository and complete a real change with evidence that others can review.

- [ ] Decide the release unit. Recommended: one version for the skills, templates, and CLI together.
- [ ] Decide if the CLI needs Bun on the user's machine or ships as compiled binaries. Teams that do not use JavaScript may not have Bun.
- [ ] Write the [installer](docs/product/glossary.md#installer). It copies the skills and templates to the location of each AI coding tool and pins the CLI version. It does not need a `package.json` in the target project.
- [ ] Define the release flow: Semantic Versioning, `CHANGELOG.md`, Git tag, and package publish.
- [ ] Install AIDDbot in this repository with the installer.
- [ ] Prepare a clean repository with its own `AGENTS.md`. Another person installs AIDDbot and completes a change.
- [ ] Repeat one test with a second AI coding tool and the same shared files.
- [ ] Update the `README.md` with the tested steps. Add notable changes to `CHANGELOG.md`.
- [ ] Review the findings.

Done when: the M3 outcome above is met and the README states how to install, update, and load AIDDbot in each tool.

## M4 · Knowledge explorer for teams

People understand their own project in the knowledge explorer: its process, product, and technology. It reduces the cognitive debt of people who work with agents. [Explorer (W8)](docs/process/knowledge-wiki.md#model)

Until M4, the explorer gets fixes only. [Finding F8](docs/process/dogfooding.md#findings)

- [ ] Decide which parts of the brain and the wiki the explorer reads in a team project.
- [ ] Make the [brain contract](docs/technology/explorer-development.md#brain-contract) generic. It must not depend on AIDDbot documents.
- [ ] Decide if the explorer becomes a separate package with its own version. It can when it depends only on the installed catalog and not on AIDDbot documents.
- [ ] Ship the explorer with the M3 installer.
- [ ] Test it on this repository and on a team repository.
- [ ] Review the findings.

Done when: a team that installed AIDDbot builds its explorer from its own brain.

When a release completes a milestone, the milestone can link to that version in the [changelog](CHANGELOG.md).

## Later

Names only. Design one when a real change needs it.

- Optional integrations for each tool, such as hooks.
- Monitoring log and performance budget.
- Customization for each project (`.aiddbot/`).
- Wiki log and automatic ingest on change close.
- List the specs of each milestone, in a script or in the knowledge explorer.
- Ontology, if a real consumer needs it.
