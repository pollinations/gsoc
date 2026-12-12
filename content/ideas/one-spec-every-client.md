---
title: "One Spec, Every Client: SDK, CLI and MCP on OpenAPI"
slug: one-spec-every-client
order: 2
theme: Developer tools
size_hours: 175
difficulty: Intermediate
primary_mentor: voodoohop
backup_mentor: Circuit-Overtime
repository: https://github.com/pollinations/pollinations
setup: https://github.com/pollinations/pollinations/blob/main/DEVELOP.md
summary: Turn gen's published OpenAPI description into test cases that the Pollinations SDK, CLI and MCP server all run, so a bug fixed in one client stays fixed in all of them.
in_short: The Pollinations SDK, CLI and MCP server each talk to the same API, and each gets it wrong in its own way. Give all three one shared set of tests, taken from the API's own description.
skills:
  - TypeScript and JavaScript
  - OpenAPI
  - Command-line tools
  - Test design
related_issues:
  - "21505 polli auth login can poll past device-code expiry"
  - "21513 CLI SSE parser discards multiline and malformed events"
  - "21548 MCP generateText returns success for errors sent with HTTP 200"
---

## Description

Pollinations ships three clients of its own: the JavaScript SDK
(`packages/sdk`, including React hooks), the `polli` command-line tool
(`packages/polli-cli`) and an MCP server for AI agents (`packages/mcp`). They
don't share code, so each one handles streaming, errors, device sign-in and
tool calls on its own. The same kinds of bug turn up in each in turn:

- sign-in that keeps polling after the code has expired;
- streams whose last event is lost;
- failures reported as success;
- exit codes that hide errors.

Gen already publishes a machine-readable description of the API at
`/openapi.json`, built from the route definitions. ==No client tests against it
today==, so when a client and the API stop matching (**drift**), nothing catches
it.

**Impact.** ==One set of cases catches a whole class of bug in all three
clients at once.== A newcomer who builds it ends
up understanding every client.

## Expected outcomes

- A small set of request and response cases derived from `/openapi.json`:
  chat, tool-call history, stream endings, error envelopes, device sign-in,
  and the CLI's exit codes and JSON output.
- Each client's existing test suite runs the cases, with no new test framework.
- CI fails when a client drifts from the spec.
- Fixes for the drift found, one pull request per client.

## Stretch goals

- A report in CI showing which client supports which part of the spec.
- Detecting spec changes that no client handles yet.

## Out of scope

- Rewriting any client.
- Third-party clients (see **Drop-in Ready**).

## How success is measured

- The cases run in pull-request CI without secrets.
- Reverting known past fixes (device-code expiry, stream endings, exit codes)
  makes the suite fail.
- All three clients pass the shared cases, or each gap is recorded with a
  maintainer decision.

## Warm-up tasks

1. Set up the repository from a clean checkout following `DEVELOP.md`, and run
   `npm test --workspace @pollinations/sdk`.
2. Fetch `/openapi.json` from a local or public gen and find the schema for one
   chat response. Compare it with `packages/sdk/src/types.ts`.
3. Read an open client fix, such as pull request #21506 (for #21505), #21514
   (for #21513) or #21549 (for #21548). Write a test that fails without it, and
   say whether the same bug could exist in the other two clients.

## Terms used on this page

- **Client**: a program or library that calls the API.
- **OpenAPI**: a standard, machine-readable way to describe an HTTP API.
- **MCP server**: a program that offers tools to AI agents through the Model
  Context Protocol.
- **Device sign-in**: logging in on a terminal by entering a code in a browser.
- **Exit code**: the number a command-line program returns; 0 means success.
