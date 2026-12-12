---
title: "Warm-up: set up the code without keys"
description: Set up the Pollinations code from a clean checkout without API keys - prerequisites, exact commands for each area, known limitations and warm-up tasks.
heading: Set up the code *without keys*
lead: Every warm-up task works from a public checkout, with no API key, paid account or encrypted configuration. This page gives the commands for each area of the code, taken from the package scripts that CI runs.
tldr:
  - ==You never need a Pollinations key, password or paid account== to set up the code or do a warm-up task.
  - You need Git, Node.js 24 and npm.
  - Each area below lists its commands. Run the one for your idea.
  - "Skip the secrets section at the start of `DEVELOP.md`: it is for maintainers."
  - If a step asks for a secret, report it. That is a bug in our instructions.
next:
  - /ideas/
  - /contributor-guide/
  - /proposal/
---

## Before you start

- **Git**, to clone the repository.
- **Node.js 24** and npm. CI uses Node 24. The MCP server needs at least
  Node 22.18.

```sh
git clone https://github.com/pollinations/pollinations
cd pollinations
npm ci
```

## The commands for each area

| Area | Ideas | Run from | Command |
|---|---|---|---|
| SDK | One Spec, Build Anywhere | repository root | `npm test --workspace @pollinations/sdk` |
| API text tests | Drop-in Ready | `gen.pollinations.ai/` | `npx vitest run test/text` |
| CLI | One Spec, Build Anywhere | `packages/polli-cli/` | `npm ci` then `npm test` |
| MCP server | One Spec, Build Anywhere | `packages/mcp/` | `npm ci` then `npm test` |
| App catalog | Trusted App Catalog | repository root | `node --test operations/app-management/ingestion/submission.test.js` |

The CLI and the MCP server are not part of the root workspace, so they have
their own `npm ci`.

## How the tests avoid keys

- **The API tests replay recorded responses.** Gen's tests play back saved
  provider replies, so no model is called. For Drop-in Ready, run them with
  `TEST_VCR_MODE=replay-only`: a missing recording then fails instead of
  trying to call a live provider.
- **The client and catalog tests need no keys.** CI runs the SDK, CLI, MCP and
  app catalog tests without secrets on pull requests that change them, and
  they run the same way on your computer.

## Known limitations

- `DEVELOP.md` starts with setting up encrypted secrets (SOPS). You don't
  need that section.
- Running the whole platform locally (`npm run dev`) is not needed for any
  warm-up task.
- CI runs on Linux only. On Windows or macOS some tests may fail for reasons
  that have nothing to do with your change. Report them: fixing that is the
  [Build Anywhere](/ideas/build-anywhere/) idea.

## Then pick a task

Each idea page has a **Warm-up tasks** section near the end. Choose one, do
it, and share the result in a pull request or an issue comment.

- [Drop-in Ready](/ideas/drop-in-ready/#warm-up-tasks)
- [One Spec, Every Client](/ideas/one-spec-every-client/#warm-up-tasks)
- [Trusted App Catalog](/ideas/trusted-app-catalog/#warm-up-tasks)
- [Build Anywhere](/ideas/build-anywhere/#warm-up-tasks)
