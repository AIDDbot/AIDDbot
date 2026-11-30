# Changelog

This file tracks notable changes to AIDDbot. It follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and uses [Semantic Versioning](https://semver.org/).

## Unreleased

### Changed

- The document catalog replaces cumulative project levels with core and optional types that teams can adopt individually. Scope describes membership. The explorer shows usage guidance on each type page and opens the shared [brain index](docs/wiki/index.md) from the overview. Ordinary sources keep their existing IDs and paths and can omit the type in their metadata. [`s0013`](docs/product/specs/s0013-document-catalog/s0013.spec.md)

- The [document catalog](docs/process/document-types.md#document-catalog) describes each type by `Scope` (`PROJECT`, `CHANGE`), `Level`, `Kind`, and `Path`. A project chooses the level `essential`, `standard`, or `complete`; a change document takes its impact level. Every project keeps a notepad. The document folders table and `MUST`, `SHOULD`, and `COULD` go away. The explorer groups the brain map by the `Kind` column. [`s0012`](docs/product/specs/s0012-catalog-scope-level-path/s0012.spec.md)
- Split the documentation catalog into [change flow](docs/process/change-flow.md), [document types](docs/process/document-types.md), and [document writing](docs/process/document-writing.md). The explorer reads the new pages. The `routine` impact level records a commit and a journal entry. Every project keeps a journal. [`s0011`](docs/product/specs/s0011-split-the-catalog/s0011.spec.md)
- Only a `medium` or `large` change gets its own branch and pull request. Other work goes directly to `main`. A person approves a `small` spec with the diff, before the commit. [Principles](docs/process/change-flow.md#principles)
- AIDDbot has two [pillars](docs/product/intent.md#purpose) at the same level: knowledge management and work management. The [knowledge loop](docs/process/knowledge-wiki.md#knowledge-loop) (Ingest, Organize, Query, Audit) replaces the wiki operations and covers the whole project brain, inside and outside changes. [`a0005`](docs/technology/adr/a0005-manage-knowledge-as-a-pillar.md)

- Split the intent into [purpose and foundations](docs/product/intent.md), [lifecycle](docs/product/lifecycle.md), and [building blocks](docs/product/building-blocks.md). The explorer reads the new pages and shows the first [ADRs](docs/technology/adr/). Moved the open proposals to the [documentation catalog](https://github.com/AIDDbot/AIDDbot/blob/7e4e528b8bc8de1bed586a4ef5feb693e2ec010e/docs/process/documentation-catalog.md#pending). [`s0010`](docs/product/specs/s0010-short-intent-and-adrs/s0010.spec.md)

- People change the project brain through agents and skills. A person can fix a small error by hand. The new milestone [M4](ROADMAP.md#m4--knowledge-explorer-for-teams) makes the knowledge explorer the generic tool for people to understand any AIDDbot project.
- `readme` has kind `PRODUCT`, `adr` has kind `TECH`, and `page` has kind `PROCESS`. Only `wiki-page` takes its kind from its subject. ADRs go in `docs/technology/adr/`.
- The brain map of the explorer groups the brain document types by kind, with one frame for each kind. The explorer reads the Kind tables of the catalog, so the brain contract has nine tables.
- Moved specs and their change documents to `docs/product/specs/` and the notepad to `docs/process/`. The roadmap now holds the milestone tasks and future ideas. The new [dogfooding page](docs/process/dogfooding.md) holds the rules and findings. The explorer reads the new paths ([`s0008`](docs/product/specs/s0008-folders-by-kind/s0008.spec.md)).
- The project brain groups original documents by process, product, and technology. Agents use the [wiki index](docs/wiki/index.md) to find them. The explorer reads the original documents and includes change documents in the brain map. The explorer tables are now the brain contract ([`s0007`](docs/product/specs/s0007-separate-brain-and-wiki/s0007.spec.md)).

- No linter runs until Bun ships `bun lint`. The script checks are the type check and the tests.
- Roadmap milestones use the codes `M0` to `M9` instead of `H1` to `H4`. A `feat` or `fix` spec names its milestone in the new `milestone` field of `META`.
- A person requests a spec or approves a proposal before an agent creates the file or assigns an ID.
- Routine maintenance goes straight to verification.
- Moved the product milestones to [ROADMAP.md](ROADMAP.md). It describes the outcome of each milestone.
- Maintainers publish the explorer on demand with `bun run explorer:publish`. The command pushes a clean local `main` that is ahead, builds it with the installed dependencies, and pushes the site to GitHub Pages. It stops on uncommitted changes, another branch, or a `main` behind `origin`.
- The explorer gives the information in layers (`s0005`). The overview at `#/` shows the phases, the project brain as one box, and the steps. The change loop map (`#/map/change`) shows the document types of each step, with a filter of impact level. The brain map (`#/map/brain`) shows who writes and reads each brain document. The building blocks have their own view, `#/blocks`. The breadcrumbs and the mini-map follow the parent map of each element.
- The impact levels table has the columns `Skips` and `Adds`. The explorer reads it: the wiki contract has seven tables.
- Design system: blue `primary` marks everything that the reader can act on, and only that. The new green `accent` token marks what the reader cannot act on but is important: borders, the current page, connections, text, and decoration. The explorer applies the rule: boxes that are links have a blue border.
- Naming review (`s0004`): the living project documents between the two loops are the project brain. The document ID of `AGENTS.md` is `agents`. Analysis writes the feature files and updates the `roadmap`, and it reads the whole project brain.
- The lifecycle has two loops. The project loop has four phases: Foundation, Development, Release, and Maintenance. The change loop has the five steps of each change, inside Development. Each name is used once. The lifecycle phases table has the columns `Work`, `Uses`, and `Produces`, like the change flow. (`s0003`)
- Close writes the `changelog` entry to `Unreleased`. Release reads it and groups many closed changes into one version.
- The explorer map shows the project loop on top, the project brain in the middle, and the change loop at the bottom, with each change document under its step. The phase page shows `Uses`, `Produces`, and, for Development, the steps.
- Implementation repeats the quality checks until they pass: build, format, lint, and unit tests. Foundation sets up their commands. Verification runs the end-to-end tests and an agent review of the diff against the review gates. AIDDbot ships three default gates (security, user experience, maintainability), and each project can configure its own.
- Each change got its own folder, with `s<NNNN>.spec.md`, one `s<NNNN>-US<n>.feature` for each user story, and `s<NNNN>.plan.md` and `s<NNNN>.review.md` when they exist. Each file name starts with the spec ID, so an editor tab shows which change it is. Specs `s0001` and `s0002` moved to their folders.
- Feature files are change documents. The end-to-end tests generated from them are the living part.
- Each change has an impact level: `small`, `medium`, or `large`. It replaces the criterion for separate plan and review documents. A `small` change has a short spec and gets its approval in the pull request.
- User stories follow the `USERSTORY` standard. The spec Solution can have a Data model with a Mermaid ER diagram.
- Foundational documents moved into the AIDDbot wiki in `docs/wiki/`, with an index of About, Method, and Development pages.
- Script toolchain split into the AIDDbot CLI page and the CLI development page.
- `META` uses `created` and `updated` dates instead of `date`.
- Change flow steps: Analysis, Design, Implementation, Verification, and Close.
- Spec sections are Problem, Solution, and Verification, with 1 to 3 user stories and a checklist of up to 9 EARS requirements. After approval, only checkboxes and status change; failures and findings go to a review report.
- An accepted spec can go back to draft before its implementation starts.
- The change flow and the status use are tables. The building blocks table adds Templates, Wiki, and a Relations column. The page rules protect the tables that the explorer reads.
- Spec `s0002` rewritten: the web knowledge explorer is now a visual story of AIDDbot, with a map, one page per element, and the full documents.

### Added

- Daily [session journal](docs/process/document-writing.md#session-journal) with commit links, available in the knowledge explorer ([`s0009`](docs/product/specs/s0009-session-journal/s0009.spec.md)).
- Shared [notepad](docs/process/NOTEPAD.txt) for session handoffs between people and agents.
- Public knowledge explorer on GitHub Pages (`s0006`).
- Fifth spec, `s0005`: give the explorer maps in layers.
- Fourth spec, `s0004`: apply the naming review.
- Form tag (`DOC`, `CODE`) and a `Form` column in the document catalog. The catalog rows follow the lifecycle order.
- Project brain: the `LIVE` `DOC` project documents that each change reads and Close updates. Glossary terms for project brain and Development.
- Third spec, `s0003`: separate the project loop and the change loop.
- `feature-file` document: Gherkin scenarios tagged with their requirement code, run by end-to-end tests.
- `domain-model` document: bounded contexts, aggregates, and entities, with a Mermaid ER diagram.
- `code`, `unit-test`, and `check-report` document types for the output of Implementation. The agent reads each check report and fixes the code until the checks pass.
- `e2e-test` and `test-report` document types. Another agent instance writes the end-to-end tests in their own package, without reading the source code. Verification runs them and keeps a test report.
- Glossary terms for end-to-end test, test report, check report, scenario, feature file, domain model, quality check, and review gate.
- Knowledge explorer in `packages/explorer/`: a static site with a map of the method, one page with an animated diagram for each phase, step, building block, and document type, and the full documents. Run it with `bun run explorer:dev`.
- Explorer development wiki page and the knowledge explorer glossary term.
- Second spec, `s0002`: build the web knowledge explorer, closed with a review report of its evidence and findings.
- First spec, `s0001`: build the AIDDbot wiki.
- `roadmap` document type for the project plan, and the installer term.
- Lifecycle phases with project and change levels.
- Glossary terms for repository, project, package, product, and system, and the problem, solution, and verification views.

- Project plan with four milestones (base documentation and wiki, lifecycle skills, deterministic CLI, distribution), the dogfooding rules, and a list of future ideas.
- Change flow with one spec per change and an explicit criterion for separate plan and review documents.
- Proposed repository layout for the specs, templates, skills, and CLI.
- Foundational documentation for the project scope, documentation standards, knowledge wiki, and script toolchain.
- Shared `DESIGN.md` with the colors, fonts, and Mermaid rules for AIDDbot documents and diagrams.
- Git rules for consistent LF line endings and for ignoring local and generated files.
- Package metadata for versioning, authorship, and licensing.

### Removed

- `impl-plan` document type. A `large` change tracks its progress in the Tasks of the spec.
