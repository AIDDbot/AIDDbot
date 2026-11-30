---
id: intent
type: topic
title: AIDDbot Project Intent
status: draft
created: 2026-11-24
updated: 2026-11-30
links:
  sources:
    - https://agentskills.io/specification
  related:
    - glossary
    - lifecycle
    - building-blocks
    - aiddbot-cli
    - knowledge-wiki
    - a0005
  supersedes: []
---

# AIDDbot Project Intent

## Purpose

AIDDbot is a reusable framework of skills and scripts for AI-assisted software development. It has two pillars at the same level:

| Pillar | Goal | Loop |
| --- | --- | --- |
| [Knowledge management](glossary.md#knowledge-management) | Create, organize, keep current, and give access to the whole [project brain](glossary.md#project-brain), for people and agents. | [Knowledge loop](../process/knowledge-wiki.md#knowledge-loop) |
| [Work management](glossary.md#work-management) | Take each change through the lifecycle and verify it. | [Project loop and change loop](lifecycle.md#lifecycle-phases) |

The pillars feed each other. A change reads the brain, and its Close puts what the change teaches back in the brain. [Decision](../technology/adr/a0005-manage-knowledge-as-a-pillar.md)

With both pillars, AIDDbot helps teams:

- keep the knowledge of the project current and easy to find,
- coordinate AI work across the whole lifecycle,
- apply their own standards and engineering practices,
- keep decisions, progress, and verification visible.

It works with any project type or stack. It works with AI coding tools that read `AGENTS.md` and [Agent Skills](https://agentskills.io/specification), such as Codex, Claude Code, and Cursor.

## Origin

[Alberto Basalo](https://albertobasalo.dev/) created AIDDbot. He uses it as a proof of concept for his courses at [AI Code Academy](https://aicode.academy/).

## Engineering foundations

Teams pick the practices that fit their project. Skills and templates build on:

- **Extreme Programming (XP)**: small verifiable changes, short feedback loops, continuous integration, regular refactoring.
- **Domain-Driven Design (DDD)**: one shared domain language in talk, docs, and code; bounded contexts where needed.
- **Clean Architecture**: business rules independent of frameworks and infrastructure; dependencies point to the core.
- **Testing**: TDD where it clarifies behavior; test level chosen by risk; a regression test for every defect.

## Shared core

The same core works in every AI coding tool:

- the project context in `AGENTS.md`,
- skills in the [Agent Skills](https://agentskills.io/specification) format,
- the `aiddbot` CLI, when it is needed.

There is no `CLAUDE.md`, `.cursor/rules`, or other file for one tool. Only the location of a skill and the way to load it can change between tools. The README documents them.

Hooks and tool integrations are optional and come later. See the [future ideas](../../ROADMAP.md#later).

## Inclusion criteria

A skill or script belongs in AIDDbot only if it:

1. solves a recurring need,
2. adapts to different projects,
3. produces a verifiable result,
4. works on its own, with explicit inputs and outputs for handoffs,
5. marks the decisions that need human approval and shows the evidence for them.
