---
id: documentation-catalog
type: page
title: AIDDbot Documentation Catalog
status: draft
created: 2026-11-24
updated: 2026-11-30
links:
  sources:
    - https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html
  related:
    - intent
    - lifecycle
    - glossary
    - knowledge-wiki
  supersedes: []
---

# AIDDbot Documentation Catalog

The documents that AIDDbot uses, the rules for each change, and the standards that the templates follow. See the [intent](../product/intent.md).

Status: **draft**. The catalog defines the documents that the lifecycle skills produce. The others are [names for later](#other-documents-and-standards).

## Principles

1. **Spec-first.** Create a spec only when a person requests one or approves your proposal to create one. If you think a spec is necessary, ask before you create the file or assign an ID.
2. **Spec approval.** Use one spec for the change. For a `small` change, a person approves the problem, solution, and verification requirements together with the diff, before the commit. For other changes, a person approves them before implementation. Add separate documents as the [impact level](#impact-levels) requires. After approval, only the spec checkboxes and its `status` and `updated` fields change. Freeze the spec when the change closes. This keeps the spec focused on its change. [Böckeler on SDD levels](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html)
3. **Harvest durable knowledge.** When a change closes, update the original documents that it affects, such as the glossary, process pages, and changelog. Agents then update the wiki from those sources.
4. **Fewer documents, more sections.** If content always travels with another document, it is a section of that document.
5. **Decision records.** Write an [ADR](#adr) for each significant, hard-to-reverse decision. Use Git and the [session journal](#session-journal) to record the reasons for other changes. Keep decisions tables out of documents.
6. **Branches.** Implement a `medium` or `large` change in its own branch and merge it with a pull request. Do all other work directly on `main`: `small` changes, routine maintenance, and journal entries. This keeps the history short and the process light.

### Routine maintenance

Make small changes directly. Record lasting decisions in the relevant project document. When the Git diff explains the change, the commit is enough.

Check the result directly. Examples include fixing links, refreshing the notepad, and moving a document with its links and tool references.

## Tags

Each document type has Life, Relevance, Form, and Kind tags. Every document has one kind.

### Life

| Code | Life | Rule |
| --- | --- | --- |
| `LIVE` | Living | Maintained for the whole project. Updated when knowledge changes. |
| `CHG` | Change | Written for one change. Frozen with status `done` when the change closes. A later change writes a new document. |

### Relevance

| Code | Relevance | Rule |
| --- | --- | --- |
| `MUST` | Required | Always produce it. A skill blocks completion without it. |
| `SHOULD` | Recommended | Produce it by default. Skip it only with a written reason. |
| `COULD` | Optional | Produce it only when its condition is true. |

### Form

| Code | Form | Rule |
| --- | --- | --- |
| `DOC` | Document | Text for people and agents. The [project brain](../product/glossary.md#project-brain) includes living and change documents and original sources. The wiki is a separate map of the brain and the code. |
| `CODE` | Code | Source code and tests that tools run. |

The [knowledge explorer](../product/glossary.md#knowledge-explorer) reads this table. Keep its anchor and its columns.

### Kind

| Code | Kind | Rule |
| --- | --- | --- |
| `PROCESS` | [Process](../product/glossary.md#process) | How the team works. |
| `PRODUCT` | [Product](../product/glossary.md#product-documentation) | What the team builds and why. |
| `TECH` | [Technology](../product/glossary.md#technology) | How the team builds the product. |

#### Kind of each type

Use the kind listed below for a fixed kind. Where a type gets its kind from its subject, choose one kind for each document. Put each brain document under `docs/` in the folder for its kind. A `page` is the exception: the type has kind `PROCESS`, because a page is how the team writes about one topic. Its folder shows the kind of its subject. The [wiki index](../wiki/index.md) groups links by the same kinds. See the [scaffolding layout](../technology/scaffolding.md#layout) for root documents and fixed paths.

| Kind | Document types |
| --- | --- |
| `PROCESS` | `agents`, `notepad`, `page` |
| `PRODUCT` | `readme`, `glossary`, `roadmap`, `domain-model`, `changelog`, `journal`, `spec`, `feature-file`, `review-report` |
| `TECH` | `design-system`, `adr`, `code`, `unit-test`, `e2e-test`, `check-report`, `test-report` |
| One of `PROCESS`, `PRODUCT`, or `TECH`, by subject | `wiki-page` |

Every spec and the change documents in its folder have kind `PRODUCT`. This rule also applies to process changes because AIDDbot builds and uses its own process.

## Project set

Every project creates and maintains these `LIVE` documents: `agents`, `readme`, `changelog`, and `glossary`.

Two sections of `agents` guide each change:

- **Conventions:** code style, commits, and the command of each [quality check](#quality-checks).
- **Review gates:** the [review gates](#review-gates) of the project. Without this section, the default gates apply.

Foundation sets up both sections.

## Session handoff

Projects that hand off work across sessions can keep one `docs/process/NOTEPAD.txt` in Git. People and agents read it when they start work and refresh it at the end of the session. A session can end while a change is still in progress.

Keep these three plain-text headings in order:

- `LAST SESSION` — What the last session accomplished.
- `NEXT SESSION` — What to do first when work resumes.
- `BLOCKERS` — What could hold up the next session. Name the missing dependency or the decision to make. Use `None.` when there are no blockers.

Keep each block to one or two short lines. Replace the last session's summary and carry forward any work or blockers that still matter. Use spec IDs or file paths when readers need more context. Keep task details in the spec and milestones in the roadmap.

## Session journal

Projects can keep a short journal of their work. Use one Markdown file for each day with work at `docs/product/journal/<yyyy-mm>/<yyyy-mm-dd>.md`. Append to the same file when more than one session takes place that day. Each entry has [`META`](#metadata-meta) and uses the date as its heading.

- Write one line for each change. State what changed and add the reason when the commit does not show it. Link to the commit.
- Keep file lists and diffs in Git.
- Read the journal only when you need the context of a past change. Read the [notepad](#session-handoff) at the start of each session.
- At the end of the session, refresh the notepad. Write the journal entry after the other commits and commit it as `chore(journal)`.

The journal is a product document. AIDDbot ships this rule with its [process](../technology/scaffolding.md#what-ships). The [knowledge explorer](../technology/explorer-development.md#content-scope) shows the AIDDbot journal.

## Change flow

The change flow is the work of the Development [lifecycle phase](../product/lifecycle.md#lifecycle-phases). It has five steps. A step is change level. Its name is not the name of a phase. [Routine maintenance](#routine-maintenance) goes straight to verification.

| # | Step | Work | Uses | Produces |
| --- | --- | --- | --- | --- |
| 1 | Analysis | Write the Problem section and the requirements of the [spec](#spec). Write one `feature-file` for each user story, with declarative [scenarios](../product/glossary.md#scenario) of its requirements and no interface steps. Clarify the open questions with a person. Update the `roadmap` when Analysis changes a product milestone or its order. | `roadmap`, `glossary`, `page`, `wiki-page`, `domain-model`, `adr`, `agents` | `spec`, `feature-file`, `roadmap` |
| 2 | Design | Write the Solution section and its tasks. Add a data model when the change touches data. Write an `adr` for a significant, hard-to-reverse decision. A person approves the whole spec and its scenarios. | `spec`, `feature-file`, `page`, `wiki-page`, `domain-model`, `design-system` | `spec`, `adr` |
| 3 | Implementation | Implement the change, its unit tests, and the docs. Another agent instance generates the `e2e-test` from the feature files, with the same tags. It works only in the e2e package and does not read or change the source code. Run the [quality checks](#quality-checks): build, format, lint, and unit tests. Read the `check-report`, fix the code, and repeat until they all pass. | `spec`, `feature-file`, `agents` | `code`, `unit-test`, `e2e-test`, `check-report`, and docs |
| 4 | Verification | Run the `e2e-test`. It writes a `test-report` with the result of each requirement. An agent [reviews](../product/glossary.md#review) the diff against the [review gates](#review-gates) and decides: pass or changes needed. Tick each requirement that passes. If a requirement fails or the change has findings, write a `review-report`. [Impact levels](#impact-levels) | `spec`, `e2e-test`, `code`, `check-report`, `agents` | `spec`, `test-report`, `review-report` |
| 5 | Close | Freeze the spec and harvest the knowledge. [Close a change](#close-a-change) | `spec`, `review-report` | `glossary`, `domain-model`, `page`, `wiki-page`, `changelog` |

- **Uses** and **Produces** hold document IDs from the [document catalog](#document-catalog), in backticks. Other text is plain.
- The [knowledge explorer](../product/glossary.md#knowledge-explorer) reads this table. Keep its anchor and its columns. [Page rules](knowledge-wiki.md#page-rules)

In Analysis, use the [wiki](knowledge-wiki.md#model) to find the original sources that frame the problem.

Close is the last step of a change, not a lifecycle phase. Many changes close before one Release. Analysis and Design can happen in one session, before the approval. A `small` change follows a shorter flow. [Impact levels](#impact-levels)

When the agent review asks for changes, the change goes back to Implementation.

### Quality checks

Implementation runs these deterministic checks, in this order. It repeats them until they all pass. Then the code compiles, has one style, is clean, and has unit tests.

| Check | Ensures | Examples |
| --- | --- | --- |
| Build | The code compiles or passes the type check. | `tsc --noEmit`, `dotnet build`, `cargo check` |
| Format | One code style, with no discussion in the review. | Prettier, Biome, `dotnet format`, `ruff format` |
| Lint | Clean code: no known bad patterns, unused code, or risky constructs. | ESLint, Biome, Ruff, Clippy |
| Unit tests | Each unit of code works on its own. The change adds tests for its new code. | `bun test`, Vitest, xUnit, pytest |

Rules:

- `agents` names the command of each check. One command that runs them all is best.
- Foundation sets up the checks. If a check is missing, the agent proposes a tool for the stack of the project. A person approves it. The examples are not a default.
- If a project cannot have a check yet, `agents` says why. The change is not blocked.
- Each run writes a `check-report`. The agent reads it, fixes the code, and runs the checks again. This loop is how Implementation corrects itself.
- The last `check-report` goes to Verification. The review reads it with the diff.
- These checks look at the code. Verification looks at the behavior.

### Independent end-to-end tests

The `e2e-test` checks the code from outside, so the code cannot shape its own test.

- Treat every project as a possible monorepo. The `e2e-test` is its own [package](../product/glossary.md#package). It can use another stack.
- One agent instance writes the `code` and the `unit-test`. Another agent instance writes the `e2e-test` from the feature files.
- The e2e agent reads the feature files and the public interfaces of the system. It does not read or change the source code. [Decision](../technology/adr/a0003-keep-end-to-end-test-authorship-independent.md)
- The code agent does not change the `e2e-test`. If a test looks wrong, it records a finding.

### Review gates

In Verification, an agent reviews the diff against each gate. Each gate gives pass or changes needed, with its findings. One gate with changes needed sends the change back to Implementation.

AIDDbot ships three default gates:

| Gate | The review checks |
| --- | --- |
| Security | No secrets in the code. Inputs are validated. Access rules are applied. New dependencies have no known risks. |
| User experience | The behavior and the messages match the user stories. The interface is accessible and consistent. Errors tell the user what to do. |
| Maintainability | The diff stays in the scope of the spec. The code is simple and uses the glossary terms. Each requirement has its tests. The docs are updated. |

Rules:

- A project configures its gates in the Review gates section of `agents`. It can change, remove, or add gates.
- Without that section, the default gates apply.
- A gate states what the review checks, not how to fix it.

### Change types

The type follows [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/). It guides the requirements.

| Type | Use for | Requirements |
| --- | --- | --- |
| `chore` | Tooling, dependencies, configuration, docs. No behavior change. | The check that shows the result works. |
| `refactor` | Internal structure change. No behavior change. | Behavior is unchanged. The existing checks pass. |
| `fix` | A defect. Behavior returns to what was expected. | Always a regression case: it fails before the fix and passes after it. Usually an `If … then` requirement. |
| `feat` | New or changed behavior for users. | Observable outcomes: typical (`When`), boundary (`While`, `Where`), and error (`If … then`) cases. |

An `epic` is not a change type. It only groups several specs.

### Impact levels

Each change with a spec has one impact level. The [change type](#change-types) says what the change does. The impact level says how much process it needs.

| Impact | When | Flow | Skips | Adds |
| --- | --- | --- | --- | --- |
| `small` | All are true: one [package](../product/glossary.md#package), one work session, at most 3 requirements, and no change to data, public interfaces, security, or dependencies. | A short spec: Goal, one user story, a short Solution, and 1 to 3 requirements. No `feature-file` and no data model: unit tests check the requirements. The quality checks and the review gates still run. A person approves the spec and the diff together, before the commit to `main`. | `feature-file`, `e2e-test`, `test-report` | — |
| `medium` | Not `small` and not `large`. | The full change flow. A person approves the spec at the end of Design. | — | — |
| `large` | At least one is true: more than one work session, several agents or people on the code, or more than one package. The e2e package and its agent do not count. | The `medium` flow, plus a `review-report`. The Tasks of the spec track the progress across sessions and agents. | — | `review-report` |

Rules:

- In Analysis, a skill proposes the level from the criteria. A skill can check each criterion. A person confirms the level.
- The `impact` field of the spec holds the level.
- `Skips` and `Adds` hold document IDs in backticks. `Skips` lists the document types that the level does not write. `Adds` lists the document types that the level writes in addition to the `medium` flow.
- If a `small` change grows past its criteria, it stops. It becomes `medium`: write the missing sections and get the approval before more code.
- At any level, write a `review-report` when a requirement fails or the change has findings: lessons about the way of working, what helped, and what got in the way.
- The change type and the impact level are independent. A `fix` can be `small` or `large`.

### Spec

Follow the [spec-first rule](#principles) before you create a spec. Its title is `# <id> - <title>`, such as `# s0002 - Build the web knowledge explorer`. It has three `##` sections: Problem, Solution, and Verification. They follow the [problem, solution, verification](../product/glossary.md#problem) views.

Its [`META`](#metadata-meta) adds three fields:

- `change`: the [change type](#change-types): `chore`, `refactor`, `fix`, or `feat`.
- `impact`: the [impact level](#impact-levels): `small`, `medium`, or `large`.
- `milestone`: the `roadmap` milestone that the change advances, from `M0` to `M9`. A spec gets zero or one milestone when it is created. A `feat` or `fix` spec must have it. A `chore` or `refactor` spec can omit it. A change to it later is an exception. [Decision](../technology/adr/a0004-link-specs-to-milestones.md)

| Section | Subsection | Content | Written in | When |
| --- | --- | --- | --- | --- |
| Problem | Goal | Why the change is needed. | Analysis | Always. |
| Problem | Out of scope | What the change does not do. | Analysis | Always. |
| Problem | User stories | 1 to 3 stories in [`USERSTORY`](#standards) form: `` - `US1` - As a <role>, I want <action>, so that <benefit>. `` | Analysis | Always. |
| Solution | — | A technical design that a person who does not program can read: the parts, how they work together, and the decisions. | Design | Always. |
| Solution | Data model | The entities, their attributes, and their relations, in a Mermaid `erDiagram`. Use the terms of the `domain-model`. | Design | When the change adds or changes data. |
| Solution | Tasks | Ordered checklist. Each task has a check. | Design | In a `large` change, and when tasks help to coordinate the work. |
| Verification | — | A checklist of up to 9 requirements, grouped by user story: `` - [ ] `US1R1` - <requirement> ``. | Analysis; ticked in Verification | Always. |

Rules:

- Write each requirement in [EARS](#standards), as the [change type](#change-types) asks. The `<system>` of the pattern is a [system](../product/glossary.md#system).
- Each requirement belongs to one user story. Each user story has at least one requirement.
- Codes compose: a requirement is numbered inside its user story (`US1R1`, `US1R2`, `US2R1`). From another document, add the spec ID: `s0002-US1R2`.
- Write codes and IDs as inline code. Use a hyphen `-` between a code and its text.
- A requirement states only the expected behavior. Its [scenarios](../product/glossary.md#scenario) show how to check it.
- In a `medium` or `large` `feat` or `fix`, each user story has one `feature-file` in the spec folder, such as `s0002-US1.feature`. The `Feature` has the user story tag, such as `@s0002-US1`. Each requirement has at least one scenario, tagged with its full code, such as `@s0002-US1R2`. The scenarios hold the details of each check: data, steps, and expected results. A `chore` or a `refactor` uses other checks.
- After approval, the spec changes in two ways only: a checkbox is ticked, and the `status` and `updated` fields change.
- An accepted spec can go back to `draft` only before its implementation starts. Then a person rewrites it and approves it again. After the implementation starts, a problem with the spec goes to the `review-report`.
- Failed requirements and findings go to a [`review-report`](#impact-levels). The evidence stays in the check outputs: test results, CI runs, or the review of the pull request.
- If a change needs more than 3 user stories or more than 9 requirements, it is too large. Split it into several specs, grouped by an `epic` if needed.
- The scope is the user stories and the Solution. There is no "In scope" subsection.
- A `small` spec has only the Goal, one user story, the Solution, and 1 to 3 requirements. [Impact levels](#impact-levels)

### ADR

Use [MADR](#standards) and [`META`](#metadata-meta). Record the context, considered options, decision outcome, and consequences. A person approves the decision. Set its status to `accepted` when approved. [ADR ID and file name](#document-ids-and-file-names)

### Close a change

1. Check that every task and requirement is ticked. If one is not, the `review-report` says why.
2. Set the spec status to `done`. Do not edit it again.
3. Update the `LIVE` documents that the change affects.
4. Add a `changelog` entry to its `Unreleased` section if the change matters to the people who use the project. Release reads it later.

## Document catalog

| ID | Document | Life | Form | Relevance | Standards | Purpose |
| --- | --- | --- | --- | --- | --- | --- |
| `readme` | README | `LIVE` | `DOC` | `MUST` | — | Understand the project, set it up, and make a first change. |
| `glossary` | Glossary | `LIVE` | `DOC` | `MUST` | `META` | Shared terms for people, agents, documents, and code. |
| `page` | Page | `LIVE` | `DOC` | `COULD` when a topic needs its own document | `META` | Prose about one topic. People own it, and agents and skills can help write it. |
| `wiki-page` | Knowledge wiki page | `LIVE` | `DOC` | `SHOULD` | `LLMWIKI`, `META` | An index or summary that agents write from the project brain and the code. See the [knowledge wiki](knowledge-wiki.md). |
| `agents` | Agent instructions | `LIVE` | `DOC` | `MUST` | — | `AGENTS.md`: project context, commands, conventions, and rules for agents. [AGENTS.md format](https://agents.md/) |
| `roadmap` | Roadmap | `LIVE` | `DOC` | `COULD` when work spans several milestones | `META` | Product milestones in build order, each with a short, observable outcome and its tasks. The Later section holds future ideas. A completed milestone can link to the version in the `changelog` that delivered it. |
| `notepad` | Notepad | `LIVE` | `DOC` | `COULD` when work is handed off across sessions | — | [Session handoff](#session-handoff): last session, next session, and current blockers. |
| `journal` | Journal | `LIVE` | `DOC` | `COULD` when a project keeps a record of session work | `META` | [Session journal](#session-journal) with the context of each change and a link to its commit. |
| `spec` | Change specification | `CHG` | `DOC` | `MUST` for changes that follow the change flow | `USERSTORY`, `EARS`, `MERMAID`, `META` | Problem, solution, and verification of one change. Approved before code. |
| `feature-file` | Feature file | `CHG` | `DOC` | `MUST` in a `medium` or `large` `feat` or `fix` | `GHERKIN` | The scenarios of one user story, with the details to check each requirement. Implementation generates the `e2e-test` from it. |
| `adr` | Architecture decision record | `LIVE` | `DOC` | `MUST` for a significant, hard-to-reverse decision | `MADR`, `META` | One decision: context, options, outcome, consequences. A new ADR supersedes it. Nobody edits it. |
| `domain-model` | Domain model | `LIVE` | `DOC` | `SHOULD` when the project has business data | `DDD`, `MERMAID`, `META` | Bounded contexts, aggregates, entities, and their relations in a Mermaid `erDiagram`. It uses the terms of the `glossary`. |
| `design-system` | Design system | `LIVE` | `DOC` | `COULD` with a user interface or visual outputs | — | Colors, fonts, and diagram rules. AIDDbot keeps its own in [DESIGN.md](../../DESIGN.md), in the [DESIGN.md format](https://github.com/google-labs-code/design.md/blob/0.4.0/docs/spec.md). |
| `code` | Code | `LIVE` | `CODE` | `MUST` in a change that is not docs only | — | The source code of the change. Its diff is the input of the review. |
| `unit-test` | Unit test | `LIVE` | `CODE` | `MUST` for new or changed code | — | Tests that check each unit of code on its own. The quality checks run them. |
| `e2e-test` | End-to-end test | `LIVE` | `CODE` | `MUST` when the change has a `feature-file` | — | Tests generated from the feature files. They keep the tags of the scenarios, so each test traces to its requirement. They live in their own package and stay as regression tests. |
| `check-report` | Check report | `CHG` | `DOC` | `MUST` in Implementation | — | The result of one run of the [quality checks](#quality-checks): build, format, lint, and unit tests, with each error and its place in the code. |
| `test-report` | Test report | `CHG` | `DOC` | `MUST` when Verification runs an `e2e-test` | — | The result of one run of the `e2e-test`: pass or fail for each scenario, grouped by requirement tag. |
| `review-report` | Review report | `CHG` | `DOC` | `MUST` in a `large` change, or when a requirement fails or the change has findings | `META` | Failed requirements, findings, and decisions that need human approval. |
| `changelog` | Changelog | `LIVE` | `DOC` | `MUST` | `KEEPACL`, `SEMVER`, `CONVCOMMIT` | Versioned history of notable changes. |

## Metadata (`META`)

Every Markdown document starts with YAML frontmatter, except the three documents named below:

```yaml
---
id: s0001               # Unique document ID
type: spec              # document ID from this catalog
change: feat            # spec only: chore | refactor | fix | feat
impact: medium          # spec only: small | medium | large
milestone: M1           # spec only: roadmap milestone, M0 to M9
title: Add the spec template
status: draft           # draft | proposed | accepted | done | superseded | deprecated
created: 2026-11-24     # ISO 8601 date of creation; never changes
updated: 2026-11-24     # ISO 8601 date of the last content change
links:
  sources: []           # evidence and inputs
  related: []           # other document IDs
  supersedes: []        # document IDs this one replaces
---
```

Use dates without time. Git keeps the history of status changes.

In `DESIGN.md`, put the `META` fields under `aiddbot` in the same YAML frontmatter. Keep the design format keys at the top level.

`agents`, `readme`, and `changelog` have no `META`. Tools and people read them at fixed names, and frontmatter shows as noise there. Files that are not Markdown have no `META`: `notepad`, `feature-file`, `code`, `unit-test`, `e2e-test`, `check-report`, and `test-report`.

### Document IDs and file names

| Document | `id` | File |
| --- | --- | --- |
| `spec` | `s<NNNN>`: one sequence with four digits for all change types, such as `s0001`. | `docs/product/specs/s<NNNN>-<short-slug>/s<NNNN>.spec.md` |
| `review-report` | The spec ID with a suffix: `s0001-review`. | `docs/product/specs/s<NNNN>-<short-slug>/s<NNNN>.review.md` |
| `adr` | `a<NNNN>`: one sequence with four digits, such as `a0001`. | `docs/technology/adr/a<NNNN>-<short-slug>.md` |
| `page` | The file name without `.md`. | `docs/process/<topic>.md`, `docs/product/<topic>.md`, or `docs/technology/<topic>.md`, by kind. |
| `wiki-page` | The file name without `.md`. | `docs/wiki/<topic>.md` |
| `roadmap` | `roadmap`. One current roadmap per project. | `ROADMAP.md` |
| `notepad` | No `id`. One per project. | `docs/process/NOTEPAD.txt` |
| `journal` | `journal-<yyyy-mm-dd>`. One per day with work. | `docs/product/journal/<yyyy-mm>/<yyyy-mm-dd>.md` |
| `design-system` | `design-system`. One per project. | `DESIGN.md` |
| `domain-model` | `domain-model`. One per project. | `docs/product/domain-model.md` |
| `feature-file` | No `id`. Its `Feature` tag names it, such as `@s0001-US1`. | `docs/product/specs/s<NNNN>-<short-slug>/s<NNNN>-US<n>.feature` |
| `code`, `unit-test` | No `id`. | The folders of the project. `agents` names them. |
| `e2e-test` | No `id`. | Its own [package](../product/glossary.md#package), such as `packages/e2e/`. It can use another stack. `agents` names it. |
| `check-report`, `test-report` | No `id`. | The output of the check command or the test command. Git does not keep it. CI keeps the report of each pull request. |

- Each spec has one folder, `docs/product/specs/s<NNNN>-<short-slug>/`. All its change documents go in it.
- `<short-slug>` uses lowercase words joined by hyphens.
- The ID does not show the change type. The `change` field holds it, so a spec can change its type without a new file name.
- Each change document starts its file name with the spec ID so editor tabs identify the change.
- The spec ID rule is provisional. The spec template in M1 confirms or changes it.

### Status use

| Status | Meaning | Set in | Used by |
| --- | --- | --- | --- |
| `draft` | The document is in progress. It can change. | Foundation, Analysis | `spec`, `review-report`, `glossary`, `page`, `wiki-page`, `roadmap`, `journal`, `design-system`, `domain-model` |
| `proposed` | A decision waits for human approval. | Design | `adr` |
| `accepted` | A person approved it. A `LIVE` document is then updated in place. | Design | `spec`, `review-report`, `adr`, `glossary`, `page`, `wiki-page`, `roadmap`, `design-system`, `domain-model` |
| `done` | The change closed. Nobody edits the document again. | Close | `spec`, `review-report` |
| `superseded` | A newer document replaces it. | Design | `adr`, `roadmap` |
| `deprecated` | It no longer applies, and nothing replaces it. | Design | `adr` |

- The statuses of one document type follow the table order. An `adr` ends as `superseded` or `deprecated`.
- Set a journal entry to `draft` when you create it. Later sessions can add to the same day's entry.
- **Used by** holds document IDs. The life tag is not enough, because an `adr` is `LIVE` with its own cycle.
- The [knowledge explorer](../product/glossary.md#knowledge-explorer) reads this table. Keep its anchor and its columns.

## Standards

Documents without a standard use plain Markdown and `META`. Add a standard only when a real change needs it.

| Code | Standard | Pattern or content | Used by |
| --- | --- | --- | --- |
| `CONVCOMMIT` | [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) | `<type>(<scope>): <description>` | Change types, commits, `changelog` |
| `USERSTORY` | [User story](https://www.mountaingoatsoftware.com/agile/user-stories) | `As a <role>, I want <action>, so that <benefit>.` | `spec` user stories |
| `EARS` | [Easy Approach to Requirements Syntax](https://alistairmavin.com/ears/) | `The <system> shall <response>`, with an optional `When <trigger>`, `While <state>`, `Where <feature>`, or `If <condition>, then` | `spec` requirements |
| `GHERKIN` | [Gherkin](https://cucumber.io/docs/gherkin/reference/) | `Feature`, `Scenario`, `Given`, `When`, `Then`, and `@tags` | `feature-file` |
| `DDD` | [Domain-Driven Design](https://www.domainlanguage.com/ddd/reference/) | Ubiquitous language, bounded contexts, aggregates, entities, value objects | `domain-model` |
| `MERMAID` | [Mermaid ER diagram](https://mermaid.js.org/syntax/entityRelationshipDiagram.html) | `erDiagram` with entities, attributes, and relations | `spec` data model, `domain-model` |
| `MADR` | [MADR](https://adr.github.io/madr/) | Context, drivers, options, outcome, consequences | `adr` |
| `KEEPACL` | [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) | Added, Changed, Deprecated, Removed, Fixed, Security | `changelog` |
| `SEMVER` | [Semantic Versioning](https://semver.org/) | `MAJOR.MINOR.PATCH` | `changelog`, AIDDbot CLI |
| `LLMWIKI` | [LLM Wiki pattern](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) | Summary pages linked to sources | `wiki-page` |
| `META` | [AIDDbot metadata](#metadata-meta) | [YAML](https://yaml.org/spec/) frontmatter, [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) dates | All documents |

## Other documents and standards

Names only. Add one to the tables above when a lifecycle skill needs it.

- **Documents:** `conventions` (a section of `agents` for now), `impl-plan` (the Tasks of the spec for now), `prd`, `decision-note`, `vision`, `business-rules`, `process-model`, `example-map`, `quality-attrs`, `tech-design`, `architecture`, `api-contract`, `event-contract`, `data-schema`, `threat-model`, `spike`, `migration-plan`, `release-notes`, `deploy-plan`, `runbook`, `postmortem`, `tech-debt`, `diataxis-doc`.
- **Regulated profile:** `brd`, `srs`, `use-case`, `traceability`. If a project needs regulated documentation, its obligations decide what to add.
- **Spec sections for later:** `defect`, `ui-spec`, `decision-table`, `state-model`, `sequence`, `ui-checklist`.
- **Standards:** `RGB`, `BCP14`, `CONVCOMMENTS`, `AGENTSMD`, `SCRUM`, `LEANCANVAS`, `JTBD`, `UC`, `ISO29148`, `ARC42`, `BLAMELESS`, `DIATAXIS`, `DESIGNMD`, `UML`, `C4`, `BPMN`, `DMN`, `OPENAPI`, `ASYNCAPI`, `JSONSCHEMA`, `DTCG`, `CSF`, `3C`, `INVEST`, `EXMAP`, `ISO25010`, `WCAG`, `APG`, `STRIDE`, `ASVS`, `AAA`, `BVA`.

## Pending

Brainstorm proposals go here until they become rules.

### Core documents: roadmap, spec, feature file

Proposals from 2026-11-26. Status: proposed.

The three core documents are the `roadmap` to decide what to do, the `spec` to implement a change, and the `feature-file` for end-to-end tests. `prd` stays a name for later.

| # | Proposal | Reason |
| --- | --- | --- |
| P1 | The `roadmap` is `MUST` for every project, from Foundation, even with one milestone. | Each project needs to know what to do next. |
| P2 | The code and its tests hold the truth about behavior. Each requirement links to its tests through its scenario tag, such as `@s0002-US1R2`. | No document competes with the running system. |
| P3 | A change adds its own requirements. It does not rewrite the requirements of a closed spec. | Each spec keeps the reason for its behavior. |
| P4 | When a change makes an old requirement invalid, it deprecates it in both specs. The new spec lists `Deprecates: s0002-US1R2` in Problem. The old spec marks the requirement as deprecated and links to the new spec. This is the only edit allowed in a closed spec. | The deprecation is visible from both sides. |
| P5 | The scenario of a deprecated requirement gets the `@deprecated` tag. The e2e agent deletes its test. New scenarios cover the new behavior. | Old tests do not block valid changes. |
| P6 | If an old test fails and its requirement is not deprecated, it is a regression. Fix the code, not the test. | A failed test is never ambiguous. |

P7, the link from a spec to its milestone, is settled in [a0004](../technology/adr/a0004-link-specs-to-milestones.md).

Open questions:

- Which `META` field and format mark a deprecated requirement in a closed spec?
- Does a person approve the deprecations with the new spec?
- When is a milestone done: when its outcome is true, or when all its specs are done?
