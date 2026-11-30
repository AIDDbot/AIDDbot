---
id: document-writing
title: AIDDbot Document Writing
status: draft
created: 2026-11-30
updated: 2026-11-30
links:
  sources: []
  related:
    - change-flow
    - document-types
    - glossary
  supersedes: []
---

# AIDDbot Document Writing

## Principles

1. **Markdown with metadata.** Start each Markdown document with `META`. Use the fixed-file exceptions below.
2. **Stable names.** Give each document a predictable ID and path. Keep the same ID.
3. **Public standards only when needed.** Use a standard when a document needs it.
4. **Status shows the life.** Use the statuses below. Git keeps the history. Freeze a change document at `done`.
5. **Written for people and machines.** Use short sentences, active voice, lists, tables, and relative links.

## Writing style

- Write repository content in English. Use terms from the [glossary](../product/glossary.md).
- Use simple words and one idea per sentence. Follow the ASD-STE100 style.
- Use lists and tables to make information easy to scan. Cite sources for external facts.
- Keep the history of changes and the reasons for routine decisions in Git and the [journal](#session-journal). Keep significant decisions in [ADRs](#adr). Keep decisions tables and change history sections out of other documents.

## Metadata (`META`)

Start each Markdown document with YAML frontmatter.

```yaml
---
id: s0001
type: spec
change: feat
impact: medium
milestone: M1
title: Add the spec template
status: draft
created: 2026-11-24
updated: 2026-11-24
links:
  sources: []
  related: []
  supersedes: []
---
```

- Use a unique ID. Include `type` when the document matches a [catalog type](document-types.md#document-catalog). Ordinary sources and wiki views omit it. Use ISO 8601 dates without time. Keep the creation date fixed. Update `updated` with each content change.
- Use `links.sources` for evidence and inputs. Use `links.related` and `links.supersedes` for document IDs.
- Only specs use `change`, `impact`, and `milestone`. See [Spec](#spec).
- `AGENTS.md`, `README.md`, `CHANGELOG.md`, the notepad, and feature files have no `META`.
- Put the `META` fields of `DESIGN.md` under `aiddbot`. Keep the design format keys at the top level.

## Document IDs and file names

The [document catalog](document-types.md#document-catalog) gives the path of each type. Its placeholders use these IDs.

| Document | `id` |
| --- | --- |
| `spec` | `s<NNNN>`, one four-digit sequence for all change types. |
| `review-report` | `s<NNNN>-review`. |
| `feature-file` | Its `Feature` tag, such as `@s0001-US1`. |
| `adr` | `a<NNNN>`, one four-digit sequence. |
| Ordinary sources and wiki views | The file name without `.md`, such as `intent` or `index`. |
| `roadmap` | `roadmap`. One current roadmap per project. |
| `notepad` | No ID. One per project. |
| `journal` | `journal-<yyyy-mm-dd>`. One per day with work. |
| `design-system` | `design-system`. One per project. |
| `domain-model` | `domain-model`. |

Join the lowercase words of a slug with hyphens. Keep all change documents in the spec folder. Start their file names with the spec ID. The spec template in M1 confirms or changes the provisional spec ID rule.

## Status use

| Status | Meaning | Set in | Used by |
| --- | --- | --- | --- |
| `draft` | The document is in progress. It can change. | Foundation, Analysis | `spec`, `review-report`, `glossary`, `roadmap`, `journal`, `design-system`, `domain-model` |
| `proposed` | A decision waits for human approval. | Design | `adr` |
| `accepted` | A person approved it. A living document is updated in place. | Design | `spec`, `review-report`, `adr`, `glossary`, `roadmap`, `design-system`, `domain-model` |
| `done` | The change closed. The document is frozen. | Close | `spec`, `review-report` |
| `superseded` | A newer document replaces it. | Design | `adr`, `roadmap` |
| `deprecated` | It no longer applies and has no replacement. | Design | `adr` |

Follow the table order for each document type. An ADR ends as `superseded` or `deprecated`. Start a journal entry at `draft` and append later sessions to the same day's entry.

## Spec

Use the title `# <id> - <title>`. Write three sections in order: Problem, Solution, and Verification.

- **Problem.** State the goal and what is out of scope. Write one to three user stories in `USERSTORY` form. Use IDs `US1` through `US3`.
- **Solution.** Explain the design so a person who does not program can follow it. Include a Mermaid `erDiagram` when data changes. Use terms from the domain model. Add a Tasks checklist for a large change or when it helps coordinate work.
- **Verification.** Group up to nine EARS requirements by user story, with at least one per story. Use checklist items such as `` - [ ] `US1R1` - <requirement> ``. Use the full ID, such as `s0002-US1R2`, outside its spec. Describe the expected behavior in the requirement. Put the check details in scenarios or other verification evidence.
- A small spec has a goal, one user story, a short Solution, and one to three requirements. Its [impact level](change-flow.md#impact-levels) determines approval and verification.
- For a medium or large feature or fix, use one feature file per story. Tag the `Feature` with its full story ID, such as `@s0002-US1`, and tag at least one scenario per requirement with the full requirement ID. Chores and refactors use other checks.
- Set `change` to the [change type](change-flow.md#change-types) and `impact` to the [impact level](change-flow.md#impact-levels). Use zero or one `milestone` from `M0` to `M9`. A feature or fix must name one. A change to it after creation is an exception. [Decision](../technology/adr/a0004-link-specs-to-milestones.md)
- After approval, tick verified checkboxes and update `status` and `updated` as needed. Before implementation, a person can return the spec to `draft`, rewrite it, and approve it again. Once implementation starts, report problems with the spec in the review report. Keep evidence in check outputs, CI, or the pull request.
- Split a larger change into specs. Use an epic to group them when needed.

### Requirements by change type

| Type | Requirements |
| --- | --- |
| `chore` | A check that shows the result works. |
| `refactor` | The existing checks pass with the same behavior. |
| `fix` | A regression case that fails before the fix and passes afterward. Often use `If … then`. |
| `feat` | Observable typical (`When`), boundary (`While`, `Where`), and error (`If … then`) cases. |

## ADR

Use `MADR` and `META`. Record the context, considered options, decision outcome, and consequences. A person approves the decision. Set its status to `accepted` after approval. A new ADR can supersede it.

## Changelog

Update Unreleased at Close when a change matters to users. Release groups the changes under the new version.

## Review report

Record failed requirements, findings, and decisions that need human approval during Verification. Close records why each open item remains open.

## Session handoff

Projects that hand off work across sessions can keep one `docs/process/NOTEPAD.txt` in Git. Read it at the start of a session and update it at the end.

| Heading | Content |
| --- | --- |
| `LAST SESSION` | What the last session accomplished. |
| `NEXT SESSION` | What to do first when work resumes. |
| `BLOCKERS` | What could hold up the next session. Use `None.` when there are no blockers. |

Use the headings in this order. Keep each block to one or two short lines. Carry forward work and blockers that still matter. Use spec IDs or file paths for context. Keep task details in the spec and milestones in the roadmap.

## Session journal

Use one Markdown file for each day with work. Use `META` and the date as the heading. Append to the same file for later sessions that day.

- Write one line per change and link its commit. Add the reason when the commit does not show it.
- Keep file lists and diffs in Git. Read the journal when you need the context of a past change.
- At the end of a session, refresh the notepad when the project has one. Write the journal entry after the other commits. Commit it as `chore(journal)`.

Browse the [journal folders](../product/journal/) or open the `journal` document type in the explorer. The journal is a product document. AIDDbot ships the rule with its [process](../technology/scaffolding.md#what-ships). The [knowledge explorer](../technology/explorer-development.md#content-scope) shows the AIDDbot journal.

## Standards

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
| `LLMWIKI` | [LLM Wiki pattern](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) | Summary pages linked to sources | Wiki views |
| `META` | [AIDDbot metadata](#metadata-meta) | YAML frontmatter and ISO 8601 dates | Markdown documents with metadata |

## Pending

- **P3.** Add requirements in the spec of the new change. Keep the old spec as the record of its change.
- **P4.** When a change invalidates a requirement, mark it deprecated in both specs. List it in Problem with `Deprecates: s0002-US1R2`. Link the old requirement to the new spec. Decide which `META` field or format to use and whether a person approves the deprecations with the new spec.
