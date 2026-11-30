---
id: a0003
type: adr
title: Keep end-to-end test authorship independent
status: accepted
created: 2026-11-30
updated: 2026-11-30
links:
  sources:
    - https://github.com/AIDDbot/AIDDbot/blob/8394828b0692f5c266c8f5ecc6d52b5074b0b585/docs/process/documentation-catalog.md#decisions
  related:
    - change-flow
  supersedes: []
---

# Keep end-to-end test authorship independent

## Context and Problem Statement

Catalog decision 47 set the authorship and location of end-to-end tests. An agent that writes both the application code and these tests can make them agree even when the behavior misses a requirement.

## Considered Options

- Have the implementation agent write application code, unit tests, and end-to-end tests.
- Have a separate agent write the end-to-end tests in their own package.

## Decision Outcome

Use a [separate agent and package](https://github.com/AIDDbot/AIDDbot/blob/7e4e528b8bc8de1bed586a4ef5feb693e2ec010e/docs/process/documentation-catalog.md#independent-end-to-end-tests) for end-to-end tests. The test agent uses the feature files and the public interfaces. The implementation agent writes the application code and its unit tests.

### Consequences

- End-to-end tests check the requirements from outside the application code.
- The test package can use its own stack. Feature files and public interfaces provide the handoff.
