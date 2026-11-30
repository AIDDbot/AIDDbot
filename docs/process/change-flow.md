---
id: change-flow
type: topic
title: AIDDbot Change Flow
status: draft
created: 2026-11-30
updated: 2026-11-30
links:
  sources:
    - https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html
  related:
    - lifecycle
    - document-types
    - document-writing
  supersedes: []
---

# AIDDbot Change Flow

## Principles

1. **Approval before code.** A person approves the problem, solution, and verification before implementation. For a small change, approval covers the spec and diff together before the commit.
2. **Process by impact.** A routine change needs no spec. A large change needs more checks.
3. **Verification.** Automatic checks and end-to-end tests check the change when applicable. An agent reviews the diff. A person approves the result.
4. **Close.** When a change closes, update the documents that it affects. Record a significant, hard-to-reverse decision in an ADR.
5. **Traceable history.** Each change with a spec has its own spec, frozen at close. Commits follow Conventional Commits. Only medium and large changes use a branch and a pull request.

## Change flow

Development is the [lifecycle phase](../product/lifecycle.md#lifecycle-phases) that holds the change flow. Close finishes one change. Release can follow many closed changes.

| # | Step | Work | Uses | Produces |
| --- | --- | --- | --- | --- |
| 1 | Analysis | Use the wiki to find original sources. Write the Problem and requirements of the [spec](document-writing.md#spec). For a medium or large feature or fix, write one feature file per user story with declarative [scenarios](../product/glossary.md#scenario). Resolve open questions with a person. Update the roadmap when a milestone or its order changes. | `roadmap`, `glossary`, `topic`, `wiki-page`, `domain-model`, `adr`, `agents` | `spec`, `feature-file`, `roadmap` |
| 2 | Design | Write the Solution. Add a data model when the change touches data. Write an [ADR](document-writing.md#adr) for a significant, hard-to-reverse decision. A person approves the spec and its scenarios. Analysis and Design can share a session. | `spec`, `feature-file`, `topic`, `wiki-page`, `domain-model`, `design-system` | `spec`, `adr` |
| 3 | Implementation | Implement the change, unit tests, and docs. A separate agent writes end-to-end tests from the feature files. Run the [quality checks](#quality-checks) and repeat until they pass. | `spec`, `feature-file`, `agents` | Updated docs |
| 4 | Verification | Run the end-to-end tests when they apply. Record pass or fail by scenario and requirement. Review the check results and the diff against the [review gates](#review-gates). Tick each requirement that passes. Write a review report for failures or findings and return to Implementation when changes are needed. | `spec`, `agents` | `spec`, `review-report` |
| 5 | Close | Freeze the spec and harvest the knowledge. [Close a change](#close-a-change) | `spec`, `review-report` | `glossary`, `domain-model`, `topic`, `wiki-page`, `changelog` |

## Impact levels

Each change has one impact level. Each level adds to the level below it.

| Level | Spec | Record | Skips | Adds |
| --- | --- | --- | --- | --- |
| `routine` | None. Check the result directly. | A Conventional Commit and one line in the journal. | `spec`, `feature-file`, `review-report` | — |
| `small` | Short. A person approves the spec and the diff together. | The spec, the commit, and the journal. | `feature-file` | — |
| `medium` | Full. A person approves it before implementation. | As small, plus a branch and a pull request. | — | — |
| `large` | Full, with tasks. | As medium, plus a review report. | — | `review-report` |

- **Routine.** Fix links, refresh a handoff, or make another maintenance change that can be checked directly. Record lasting decisions in the relevant document.
- **Small.** One [package](../product/glossary.md#package), one work session, up to three requirements, and no change to data, public interfaces, security, or dependencies. Unit tests check requirements for code changes. Quality checks and review gates still apply.
- **Medium.** Use the full flow when the change meets neither the small nor the large criteria.
- **Large.** More than one implementation session, several people or agents on the code, or more than one package. Exclude the end-to-end package and its agent from these counts.
- Start a spec from a request. Today a person requests it or approves a proposal to create it. A skill can propose a level from the criteria. A person confirms it. Record the level in the spec's `impact` field.
- If a small change grows, stop implementation. Write the missing spec sections and get approval for the medium change.
- Write a review report when a requirement fails or the change has findings. Report failures, lessons, and decisions that need human approval.

## Change types

The change type describes the change and sets its [Conventional Commit](document-writing.md#standards) type. It is independent of its impact level.

| Type | Use for |
| --- | --- |
| `chore` | Tooling, dependencies, configuration, or docs. |
| `refactor` | Internal structure with the same behavior. |
| `fix` | A defect. Restores expected behavior. |
| `feat` | New or changed behavior for users. |

An epic groups specs. See [requirements by change type](document-writing.md#requirements-by-change-type).

## Quality checks

Run these checks in order and repeat until they pass.

| Check | Ensures | Examples |
| --- | --- | --- |
| Build | The code compiles or passes the type check. | `tsc --noEmit`, `dotnet build`, `cargo check` |
| Format | The code follows one style. | Prettier, Biome, `dotnet format`, `ruff format` |
| Lint | The code avoids known bad patterns. | ESLint, Biome, Ruff, Clippy |
| Unit tests | Each unit works on its own. Test new code. | `bun test`, Vitest, xUnit, pytest |

- Foundation sets the commands in `agents`. A person approves a tool when a check needs one. Record why a check is unavailable and continue.
- Each run reports errors and their locations. Read and fix them. Verification reviews the final output with the diff. CI can retain the output for the pull request.

## Independent end-to-end tests

A separate agent writes the tests in the end-to-end package using only the feature files and public interfaces. Keep the scenario tags and keep the tests for regressions.
The implementation agent reports findings for the test agent to address. [Decision](../technology/adr/a0003-keep-end-to-end-test-authorship-independent.md)

## Review gates

In Verification, an agent reviews the diff against each gate. Each gate gives pass or changes needed, with its findings. One gate with changes needed sends the change back to Implementation.

AIDDbot ships three default gates.

| Gate | The review checks |
| --- | --- |
| Security | No secrets in the code. Inputs are validated. Access rules are applied. New dependencies have no known risks. |
| User experience | The behavior and the messages match the user stories. The interface is accessible and consistent. Errors tell the user what to do. |
| Maintainability | The diff stays in the scope of the spec. The code is simple and uses the glossary terms. Each requirement has its tests. The docs are updated. |

- A project configures its gates in the Review gates section of `agents`. It can change, remove, or add gates.
- Without that section, the default gates apply.
- A gate states what the review checks.

## Close a change

1. Check that every task and requirement is ticked. For each open item, record the reason in the review report.
2. Set the spec status to `done` and freeze it.
3. Update the living documents that the change affects. Agents then update the wiki from those sources.
4. Add a changelog entry to Unreleased if the change matters to the people who use the project. Release reads it later.

## Pending

- Decide whether to assess impact by size and risk (blast radius).
- **P2.** Let code and its tests hold the truth about behavior. Link each requirement to its tests through the scenario tag.
- **P5.** Tag the scenario of a deprecated requirement with `@deprecated`. The end-to-end test agent removes the test. New scenarios cover the replacement behavior.
- **P6.** Treat a failed test of a current requirement as a regression and fix the code.
- **P7.** Settle how the impact level and the [project level](document-types.md#level) combine. The project level says which change documents a project uses: `spec` is `essential`, and `feature-file` and `review-report` are `standard`. The impact level says which of them one change writes. Open: whether an `essential` project writes feature files or a review report in a `large` change, and how the impact levels table shows the project level.
