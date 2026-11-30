---
id: glossary
title: AIDDbot Glossary
status: draft
created: 2026-11-24
updated: 2026-11-30
links:
  sources:
    - AGENTS.md
    - docs/process/dogfooding.md
    - ROADMAP.md
    - https://www.domainlanguage.com/ddd/reference/
  related:
    - intent
    - document-types
    - knowledge-wiki
    - aiddbot-cli
  supersedes: []
---

# AIDDbot Glossary

The shared language of AIDDbot. People, agents, documents, and code use these terms with these meanings. This page is the single source of truth for them.

## How to use this glossary

- Use the term exactly as written here.
- **Avoid** marks words that cause real confusion. Do not use them for the same concept.
- Write a code identifier in backticks, such as `spec`.
- Link to a term with its anchor, such as `glossary.md#spec`.
- Add or change a term here first. Then update the documents that use it.
- Add a term when two or more documents use it, or when people confuse it with another term.

## Terms

| Term | Definition | Code |
| --- | --- | --- |
| <a id="aiddbot"></a>AIDDbot | A framework of reusable skills, document templates, and scripts for AI-assisted software development. It has two pillars: knowledge management and work management. [Intent](intent.md#purpose) | — |
| <a id="person"></a>Person | A human who works on a project: writes specs, reviews changes, and gives human approval. **Avoid:** user. A user is the end user of the software. | — |
| <a id="agent"></a>Agent | An AI model that works in an AI coding tool. It follows skills and project context, and it calls scripts. | — |
| <a id="ai-coding-tool"></a>AI coding tool | An application that runs an agent on a project, such as Codex, Claude Code, or Cursor. [Shared core](intent.md#shared-core) | — |
| <a id="dogfooding"></a>Dogfooding | Testing AIDDbot on AIDDbot. This repository uses each skill, template, and script as soon as it exists. [Rules](../process/dogfooding.md#dogfooding-rules) | — |
| <a id="skill"></a>Skill | Instructions for a recurring development activity: objective, required context, expected outputs, and checks. The agent chooses the approach. [Building blocks](building-blocks.md#building-blocks) | `SKILL.md` |
| <a id="script"></a>Script | A command that does one deterministic task with defined inputs, outputs, and errors. Skills call it. **Avoid:** tool, helper. [Script contract](../process/aiddbot-cli.md#script-contract) | `aiddbot <group> <action>` |
| <a id="aiddbot-cli"></a>AIDDbot CLI | The single executable that ships all scripts as subcommands. Skills call a pinned version. [Command form](../process/aiddbot-cli.md#command-form) | `aiddbot` |
| <a id="installer"></a>Installer | The program that installs and updates a pinned AIDDbot release in a project: skills, templates, and CLI. **Avoid:** script, for the installer. [M3](../../ROADMAP.md#m3--distribution-and-versions) | — |
| <a id="repository"></a>Repository | A Git repository. The official Git term. | — |
| <a id="project"></a>Project | A repository seen as a place of work: its `AGENTS.md`, specs, wiki, and roadmap. AIDDbot installs in a project. A monorepo is one project. **Avoid:** project, for a part of a monorepo (as Nx and .NET use it). | — |
| <a id="package"></a>Package | A unit of code in a project that is built and versioned on its own, such as an npm package or a part of a monorepo. **Avoid:** module, for this concept. | `packages/` |
| <a id="product"></a>Product | What the software does or should do for its users, and the value it gives them. One or more systems deliver it. | — |
| <a id="system"></a>System | Software with observable behavior: it takes inputs and gives responses. It can be a whole product, a service, a CLI, or a component. Packages from one or more repositories build it. | `<system>` in `EARS` |
| <a id="project-context"></a>Project context | The conventions, commands, and constraints of a project that agents read before they work. | `AGENTS.md` |
| <a id="change"></a>Change | One unit of work with one change type and one impact level. A routine change goes straight to verification. Other changes follow the change flow. [Change flow](../process/change-flow.md#change-flow) | — |
| <a id="change-type"></a>Change type | The category of a change. It matches the Conventional Commits type and guides the requirements. An `epic` only groups specs. [Change types](../process/change-flow.md#change-types) | `chore`, `refactor`, `fix`, `feat` |
| <a id="impact-level"></a>Impact level | How much process a change needs: `routine`, `small`, `medium`, or `large`. A skill proposes it from criteria, and a person confirms it. It is independent of the change type. **Avoid:** level (alone), size. [Impact levels](../process/change-flow.md#impact-levels) | `impact` |
| <a id="knowledge-management"></a>Knowledge management | The pillar of AIDDbot that creates, organizes, keeps current, and gives access to the whole project brain, for people and agents. It runs the knowledge loop. [Pillars](intent.md#purpose) | — |
| <a id="work-management"></a>Work management | The pillar of AIDDbot that takes each change through the lifecycle and verifies it. It runs the project loop and the change loop. [Pillars](intent.md#purpose) | — |
| <a id="knowledge-loop"></a>Knowledge loop | The four steps that keep the project brain and its wiki current: Ingest, Organize, Query, and Audit. It runs inside a change and on its own. It is not a work loop. **Avoid:** wiki operations. [Knowledge loop](../process/knowledge-wiki.md#knowledge-loop) | — |
| <a id="change-flow"></a>Change flow | The five steps for a change with a spec: Analysis, Design, Implementation, Verification, and Close. It is the work of the Development phase. A step is change level. [Change flow](../process/change-flow.md#change-flow) | — |
| <a id="lifecycle-phase"></a>Lifecycle phase | One of the four phases of the project loop: Foundation, Development, Release, Maintenance. A phase is project level. **Avoid:** stage; phase, for a step of a change. [Lifecycle phases](lifecycle.md#lifecycle-phases) | — |
| <a id="development"></a>Development | The lifecycle phase that holds the changes. It includes the change flow and routine maintenance. [Change flow](../process/change-flow.md#change-flow) | — |
| <a id="project-brain"></a>Project brain | All the original project documentation that people, agents, and skills create. It includes living documents and sources such as specs, ADRs, and raw notes. It grows past what one person or one agent session can read whole. The knowledge wiki maps it. [Wiki model](../process/knowledge-wiki.md#model) | — |
| <a id="process"></a>Process | How the team works, including its method and project adaptations. [Kind](../process/document-types.md#kind) | `docs/process/` |
| <a id="product-documentation"></a>Product documentation | What the team builds and why, including the domain, goals, and roadmap. [Kind](../process/document-types.md#kind) | `docs/product/` |
| <a id="technology"></a>Technology | How the team builds the product, including its architecture, stack, and technical conventions. [Kind](../process/document-types.md#kind) | `docs/technology/` |
| <a id="roadmap"></a>Roadmap | The product milestones in build order, with their outcomes and tasks. The Later section holds future ideas. A completed milestone can link to the version that delivered it. AIDDbot keeps its roadmap in [ROADMAP.md](../../ROADMAP.md). | `roadmap` |
| <a id="project-level"></a>Project level | Work on the whole project: the lifecycle phases, such as Foundation or a release. [Lifecycle phases](lifecycle.md#lifecycle-phases) | — |
| <a id="change-level"></a>Change level | Work on one change, from its spec to its close: the steps of the change flow. [Lifecycle phases](lifecycle.md#lifecycle-phases) | — |
| <a id="problem"></a>Problem | What must be solved, in the domain language. The problem space of [DDD](https://www.domainlanguage.com/ddd/reference/): domain and subdomains. Analysis works on it, in each change. | — |
| <a id="solution"></a>Solution | How the software solves the problem. The solution space of DDD: bounded contexts, model, and code. Design and Implementation build it. **Avoid:** solution, for a .NET solution file. | — |
| <a id="verification"></a>Verification | The evidence that the solution solves the problem. Also the change step that checks the requirements. | Spec section |
| <a id="close"></a>Close | The last step of a change: freeze the spec, harvest the knowledge into the project brain, and add an entry to the `Unreleased` section of the `changelog`. It is not a lifecycle phase. Release reads the entries of many closed changes. [Close a change](../process/change-flow.md#close-a-change) | — |
| <a id="spec-first"></a>Spec-first | A person requests a spec or approves a proposal before the agent creates it. The spec drives the change and is frozen when it closes. Living documents keep the knowledge afterwards. [Principles](../process/change-flow.md#principles) | — |
| <a id="spec"></a>Spec | The change document with the problem, solution, and verification of one change. A person approves it before any code. For a `small` change, a person approves it with the diff, before the commit. [Spec](../process/document-writing.md#spec) | `spec` |
| <a id="user-story"></a>User story | A need of a role, in the `USERSTORY` form `As a <role>, I want <action>, so that <benefit>.` A spec has 1 to 3, coded `US1` to `US3`. [Spec](../process/document-writing.md#spec) | Spec section |
| <a id="requirement"></a>Requirement | One observable outcome that a change must produce, written in `EARS` and linked to one user story. A checkbox in the spec marks it as verified. A spec has up to 9. Each one is coded inside its user story, such as `US1R2`; from another document, `s0002-US1R2`. **Avoid:** acceptance criterion. [Spec](../process/document-writing.md#spec) | Spec section |
| <a id="scenario"></a>Scenario | One example of a requirement, in `GHERKIN` steps: `Given`, `When`, `Then`. It has the full requirement code as a tag, such as `@s0002-US1R2`. End-to-end tests run it. [Spec](../process/document-writing.md#spec) | `Scenario` |
| <a id="feature-file"></a>Feature file | A Gherkin file with the scenarios of one user story, in the spec folder, such as `s0002-US1.feature`. Analysis writes it, with declarative scenarios. A person approves it with the spec. Implementation generates the end-to-end tests from it. [Document catalog](../process/document-types.md#document-catalog) | `feature-file` |
| <a id="domain-model"></a>Domain model | The living document of the bounded contexts, aggregates, and entities of a project, with their relations in a Mermaid `erDiagram`. A spec shows only the data model that its change touches. [Document catalog](../process/document-types.md#document-catalog) | `domain-model` |
| <a id="task"></a>Task | One step of a change, small enough to verify on its own. Tasks are a checklist in the spec. | Spec section |
| <a id="review"></a>Review | A check of the diff of a change against the review gates, by an agent or a person. It decides pass or changes needed. It is part of the Verification step. **Avoid:** review, for the check of the project brain. Say "audit". | `review-report` (when separate) |
| <a id="check"></a>Check | An action that verifies a result: a test, a linter, a type check, or a manual review step. | — |
| <a id="quality-check"></a>Quality check | A deterministic check that runs in Implementation: build, format, lint, or unit tests. Foundation sets up their commands in `agents`. [Quality checks](../process/change-flow.md#quality-checks) | — |
| <a id="e2e-test"></a>End-to-end test | A test that checks the system from outside, generated from a feature file. It keeps the scenario tags. Another agent instance writes it, in its own package, without reading the source code. [Independent end-to-end tests](../process/change-flow.md#independent-end-to-end-tests) | `e2e-test` |
| <a id="test-report"></a>Test report | The result of one run of the end-to-end tests: pass or fail for each scenario, grouped by requirement tag. Verification writes it. Git does not keep it. | `test-report` |
| <a id="check-report"></a>Check report | The result of one run of the quality checks, with each error and its place in the code. The agent reads it to fix the code. The last one goes to Verification. Git does not keep it. [Quality checks](../process/change-flow.md#quality-checks) | `check-report` |
| <a id="review-gate"></a>Review gate | One area that the agent review checks on the diff. It gives pass or changes needed. The defaults are security, user experience, and maintainability. A project configures its gates in `agents`. [Review gates](../process/change-flow.md#review-gates) | — |
| <a id="evidence"></a>Evidence | The output that shows a check ran and what it found: a test result, a log excerpt, a screenshot, or a link. [Inclusion criteria](intent.md#inclusion-criteria) | — |
| <a id="finding"></a>Finding | A problem, gap, or lesson found during a change. Process findings improve the way of working. | `review-report` |
| <a id="notepad"></a>Notepad | The shared plain-text file for the current [session handoff](../process/document-writing.md#session-handoff). It states what the last session accomplished, what to do next, and what could hold up the work. | `notepad` |
| <a id="journal"></a>Journal | A short record for each day with work. Each line describes one change and links to its commit. [Session journal](../process/document-writing.md#session-journal) | `journal` |
| <a id="human-approval"></a>Human approval | A decision that a person must take before the agent continues. Skills mark these decisions and show the evidence. [Inclusion criteria](intent.md#inclusion-criteria) | — |
| <a id="living-document"></a>Living document | A document that belongs to the project and stays current for its whole life. [Scope](../process/document-types.md#scope) | `PROJECT` |
| <a id="change-document"></a>Change document | A document written for one change. When the change closes, its status becomes `done` and nobody edits it again. [Scope](../process/document-types.md#scope) | `CHANGE` |
| <a id="metadata"></a>Metadata | The YAML frontmatter at the start of every document: `id`, `type`, `title`, `status`, `created`, `updated`, and `links`. A spec also has `change`, its change type, and `impact`, its impact level. The `id` is unique. [Metadata](../process/document-writing.md#metadata-meta) | `META` |
| <a id="adr"></a>ADR | Architecture decision record. A living document for one significant, hard-to-reverse decision. A new ADR supersedes it. See the [ADR rules](../process/document-writing.md#adr). | `adr` |
| <a id="changelog"></a>Changelog | The versioned history of notable changes, in `CHANGELOG.md`. **Avoid:** log (alone). | `changelog` |
| <a id="knowledge-wiki"></a>Knowledge wiki | The shared index of the project brain and the agent-maintained views of its sources and code. Only agents write its indexes and summaries, through the knowledge loop. Each fact lives in its original source. [Wiki model](../process/knowledge-wiki.md#model) | `docs/wiki/` |
| <a id="knowledge-explorer"></a>Knowledge explorer | A static web site that helps people understand a project: a map of the method, one page for each element, and the full documents. It reads the brain documents. Today it reads AIDDbot only and does not ship. [M4](../../ROADMAP.md#m4--knowledge-explorer-for-teams) makes it generic. [Explorer development](../technology/explorer-development.md) | `packages/explorer/` |
| <a id="topic"></a>Topic | An original document about one subject of the project. People own it. A wiki page can map or summarize it. [Document catalog](../process/document-types.md#document-catalog) | — |
| <a id="wiki-page"></a>Wiki page | A map or summary that agents write from original sources. [Wiki page rules](../process/knowledge-wiki.md#wiki-page-rules) | — |
| <a id="source"></a>Source | An original input that the wiki cites and never edits, such as a closed spec, a review report, an ADR, an issue, a pull request, or a raw file. [Sources](../process/knowledge-wiki.md#sources) | — |
| <a id="harvest"></a>Harvest | Moving durable knowledge from a closed change to the original living documents that it affects. Agents then update the wiki from those documents. [Principles](../process/change-flow.md#principles) | — |
