# AIDDbot Agent Instructions

## Project status

AIDDbot is in the design stage. The repository holds its wiki, its roadmap, and its specs. Do not create code, templates, or skills unless the task asks for them.

People and agents find project sources in [`docs/wiki/index.md`](docs/wiki/index.md). The current milestone is in [ROADMAP.md](ROADMAP.md).

Read [the notepad](docs/process/NOTEPAD.txt) at the start of each work session. Update it before the session ends. [Session handoff rules](docs/process/document-writing.md#session-handoff)

At the end of the session, write the [journal entry](docs/process/document-writing.md#session-journal) after the other commits. Search the journal when you need context about a past change.

## Reference documents

Each topic has one original reference document in the project brain. Read it before you change that topic. Only agents write the wiki map and summaries, using the [wiki page rules](docs/process/knowledge-wiki.md#wiki-page-rules).

| Topic | Reference document |
| --- | --- |
| Purpose, engineering foundations, shared core, inclusion criteria | [intent](docs/product/intent.md) |
| Lifecycle phases, project loop, change loop | [lifecycle](docs/product/lifecycle.md) |
| Building blocks, document templates | [building blocks](docs/product/building-blocks.md) |
| Product milestones, outcomes, tasks, and future ideas | [ROADMAP.md](ROADMAP.md) |
| Dogfooding rules, how to use the roadmap, findings | [dogfooding](docs/process/dogfooding.md) |
| Change flow, approvals, impact levels, checks, review gates | [change flow](docs/process/change-flow.md) |
| Project set, document types, scope, level, kind, paths | [document types](docs/process/document-types.md) |
| Writing style, spec, ADRs, metadata, handoff, journal, standards | [document writing](docs/process/document-writing.md) |
| Terms | [glossary](docs/product/glossary.md) |
| Knowledge management pillar, knowledge loop, wiki model, wiki page rules, sources | [knowledge wiki](docs/process/knowledge-wiki.md) |
| CLI command form, script contract, candidate commands | [AIDDbot CLI](docs/process/aiddbot-cli.md) |
| Bun runtime, CLI development and packaging | [CLI development](docs/technology/cli-development.md) |
| Knowledge explorer, brain contract of the explorer tables | [explorer development](docs/technology/explorer-development.md) |
| Folders, skill locations, what ships | [scaffolding](docs/technology/scaffolding.md) |
| Colors, fonts, Mermaid diagrams | [DESIGN.md](DESIGN.md) |
| Notable changes | [CHANGELOG.md](CHANGELOG.md) |

When you change a rule:

1. Change it in its reference document.
2. Check the documents that the rule affects, and update them. Include the documents that apply the rule without a link to it.

## Way of working

- **Spec-first.** Create a spec only when a person requests one or approves your proposal to create one. If you think a spec is necessary, ask before you create the file or assign an ID. [Spec rules](docs/process/document-writing.md#spec)
- **Skills** define the objective, required context, expected outputs, and verification criteria. The model chooses the approach.
- **Scripts** do deterministic tasks. Skills do not repeat that logic in prose.
- **Shared core.** Do not add `CLAUDE.md`, `.cursor/rules`, or other files for one AI coding tool. [Shared core](docs/product/intent.md#shared-core)

## Scripts

Follow the [AIDDbot CLI](docs/process/aiddbot-cli.md) and [CLI development](docs/technology/cli-development.md) pages:

- TypeScript on the latest stable Bun.
- Before you finish a script change, run `bunx tsc --noEmit` and `bun test`. The same checks apply to the [knowledge explorer](docs/technology/explorer-development.md) code in `packages/explorer/`. No linter runs until Bun ships one. [CLI development](docs/technology/cli-development.md)
- Keep the headings and columns of the tables in the [explorer brain contract](docs/technology/explorer-development.md#brain-contract), or update the explorer in the same change.
- Skills call the exact package version shipped with the skills: `bunx --bun --package <package>@<x.y.z> aiddbot <command>`.
