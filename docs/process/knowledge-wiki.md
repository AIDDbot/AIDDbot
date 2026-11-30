---
id: knowledge-wiki
title: AIDDbot Knowledge Wiki
status: draft
created: 2026-11-24
updated: 2026-11-30
links:
  sources:
    - https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f
    - https://obsidian.md/
  related:
    - document-types
    - glossary
    - a0005
  supersedes: []
---

# AIDDbot Knowledge Wiki

The knowledge wiki helps agents find their way through the project brain and the code. It follows [Karpathy's LLM Wiki pattern](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f).

This page holds the [knowledge management](../product/glossary.md#knowledge-management) pillar: the brain, its wiki, and the [knowledge loop](#knowledge-loop) that keeps them current. [Pillars](../product/intent.md#purpose)

## Model

- **Project brain (W1).** The brain holds all original project documentation that people, agents, and skills create. It includes living documents, change documents, and sources such as specs, ADRs, and raw notes. The brain holds all the documentation that the project needs, so it grows past what one person or one agent session can read whole. The wiki and the explorer exist for this reason.
- **Wiki (W2).** The wiki is a separate map of the brain and the code for agents: their road map. Its index is shared by people and agents in Markdown and in the explorer. Its summaries link to original sources. It owns no facts. [Decision](../technology/adr/a0002-separate-the-project-brain-and-wiki.md) People can also read it as Markdown or as the Obsidian graph.
- **Ownership (W3).** People own the brain. They change it through agents and skills, which apply the templates and update status fields. A person can fix a small error by hand, such as a typo. Audit checks it. Only agents write the wiki, through the [knowledge loop](#knowledge-loop). They can rebuild it from its sources.
- **Views (W4).** Wiki pages can connect information from many sources. Write a new fact in its original brain document first. Cite that document from the wiki.
- **Code (W5).** Code and its tests are sources for the wiki. A code map can link to modules and explain their purpose, connections, and recurring patterns. Link to the relevant specs, ADRs, and tests. Leave code, signatures, and behavior details in their original files.
- **Size (W6).** Start with the index. Add a page when an ingest or a question shows that agents need it to navigate or answer.
- **Kind (W7).** Every brain document has one [kind](document-types.md#kind). Process covers how the team works. Product and technology together describe what the team builds, why, and how. AIDDbot ships its versioned, read-only process through skills, templates, and the CLI. Teams install it separately and keep adaptations in their own process documents. [What ships](../technology/scaffolding.md#what-ships)
- **Explorer (W8).** The [knowledge explorer](../technology/explorer-development.md) is the main tool for people to understand a project. It reads original brain documents. Today it shows the AIDDbot process and stays in this repository. [M4](../../ROADMAP.md#m4--knowledge-explorer-for-teams) makes it generic for any project.

## Repository layout

- [Brain documents under `docs/`](document-types.md#kind) live in `docs/process/`, `docs/product/`, and `docs/technology/`, by kind.
- Specs and their change documents live in `docs/product/specs/`. ADRs live in `docs/technology/adr/`. Raw sources use folders by kind.
- The shared brain index lives in [`docs/wiki/index.md`](../wiki/index.md). Add other wiki pages in `docs/wiki/` when needed.

See the [repository layout](../technology/scaffolding.md#layout) for fixed paths.

## Wiki page rules

- **Metadata.** Every wiki page starts with [`META`](document-writing.md#metadata-meta). Its `id` is the file name without `.md`.
- **Synthesis.** Start with a short summary. Link claims to their sources. Mark a claim with no confirmed source as `(unverified)`.
- **Conflicts.** If sources disagree, show both with citations in a `> [!warning] Conflict` callout. A person decides.
- **Links.** Use relative Markdown links for repository sources.
- **Explorer tables.** Keep the headings and columns of the tables in the [brain contract](../technology/explorer-development.md#brain-contract).

## index.md

Update index entries when sources are added, moved, or retired. Group links to the brain documents by process, product, and technology. Use one entry for each document. Use one index entry for the [session journal](document-writing.md#session-journal) so agents can find past entries on demand. Add code or topic maps when agents need them. People and agents can open the same sources from the index.

## Knowledge loop

The knowledge loop keeps the whole project brain current, with its wiki. It covers documents that existed before AIDDbot. It runs inside a change and on its own. [Decision](../technology/adr/a0005-manage-knowledge-as-a-pillar.md)

| # | Step | Work | Change loop use |
| --- | --- | --- | --- |
| 1 | Ingest | Bring a [source](#sources) into the brain: an existing document, an external reference, or what a change teaches. Put durable facts in the original documents. | Close |
| 2 | Organize | Give the document its place, `META`, and links. Add it to the wiki index and update the related wiki summaries. | Close |
| 3 | Query | Read the index and the relevant original sources. Answer with citations and state uncertainty. Add a wiki page if agents need a new view across sources. | Analysis, Design |
| 4 | Audit | Check stale claims, conflicts, missing sources and index entries, broken links, and invalid `META`. Fix what the sources support, flag the rest for a person, and retire superseded documents. | On demand or on a schedule |

- People see the brain in the [knowledge explorer](../technology/explorer-development.md). Both use the shared index.
- Flag each conflict for a person. A person decides.
- Organize holds the deterministic part of the loop. Scripts can do it.

## Sources

| Source | Where it lives | How the wiki cites it |
| --- | --- | --- |
| Specs and their change documents | `docs/product/specs/` | Relative link. |
| Living documents | Their original paths in the project brain. | Relative link. |
| Code and tests | Their original paths in the repository. | Relative link. |
| ADRs | `docs/technology/adr/` | Relative link. |
| Issues and pull requests | The issue tracker or the Git host | URL. |
| Incident reports and postmortems | The project documents or the incident tool | Relative link or URL. |
| Transcripts, meeting notes, articles | `docs/<kind>/raw/` | Relative link. |
| External references | The web | URL. |

Ingest only sources with durable knowledge, such as the cause of a defect or a decision taken in a pull request. Not every issue or pull request needs an ingest.

- **The raw source folders are immutable.** Files are added, never edited or deleted.
- Cite project documents in place. Do not copy them to a raw source folder.
- Cite issues, pull requests, and external references by URL. Save a local copy only when the page may change or disappear; record the original URL and capture date in its frontmatter.

## Access

- **Agents**: `agents` says: "For project knowledge, start at `docs/wiki/index.md`."
- **People**: understand the project in the [knowledge explorer](../technology/explorer-development.md). They can also read the original documents and the wiki in Obsidian or GitHub. They change the brain through agents. [Ownership (W3)](#model)

### Obsidian

[Obsidian](https://obsidian.md/) can open the repository as a vault. It reads the pages, the relative links, the `META` frontmatter as properties, Mermaid diagrams, and callouts.

Set these options in **Settings → Files & links**, so that new links stay standard Markdown:

| Option | Value |
| --- | --- |
| Use `[[Wikilinks]]` | Off |
| New link format | Relative path to file |

Known limits:

- Links to an anchor, such as `glossary.md#spec`, open the page but do not go to the section. Obsidian does not use GitHub heading anchors or HTML `<a id>` anchors.
- File names in the `links` field of `META` do not show in the graph. Obsidian shows only `[[...]]` links there.

Do not use `[[...]]` links in pages. GitHub and other editors do not read them.

## Deferred

These ideas wait for a real need.

- A `log.md` of knowledge loop runs. Git is the history.
- Automatic ingest when a change closes.

## Pending

Proposals that wait for a decision.

- **Scripts and skills of the knowledge loop.** The [knowledge loop](#knowledge-loop) defines its four steps. Decide which parts scripts do and which parts skills do, how Ingest treats documents that existed before AIDDbot, and when Audit runs. A brainstorm decides it before the M1 knowledge skills.
