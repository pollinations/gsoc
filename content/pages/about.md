---
title: About Pollinations
description: What Pollinations is, the open-source code behind it, how it is built in the open, and why it is applying to mentor in Google Summer of Code 2027.
heading: About *Pollinations*
lead: Pollinations is an open-source AI platform. This page explains what it does, which parts of its code the project ideas touch, and how the project works in public.
tldr:
  - Pollinations is open-source AI for people who make things. One API serves text, images, video, audio and more.
  - All the code is in one public repository, under the MIT licence.
  - ==Every project idea works on the parts that developers use directly:== the API, the SDK, the CLI, the MCP server and the app catalog.
  - Over 1,000 community apps built on Pollinations are listed in the app catalog.
  - Pull requests are reviewed in public, and the tests run in CI without secrets.
next:
  - /ideas/
  - /why-pollinations/
  - /operations/
---

## What Pollinations does

Pollinations lets anyone build with AI models through one API. Developers use
it to create text, images, video, audio and 3D assets, and to run agents with
tools. The same models are available from:

- **the API** at `gen.pollinations.ai`, which also speaks the OpenAI and
  Anthropic API formats;
- **the SDK** for JavaScript and TypeScript (`@pollinations/sdk`);
- **the `polli` command-line tool**;
- **an MCP server**, so AI agents can call Pollinations as a tool.

Community members publish what they build in the
[app catalog](https://pollinations.ai/apps), which lists over 1,000 apps.

## The code you would work on

All of Pollinations is in one repository,
[pollinations/pollinations](https://github.com/pollinations/pollinations). The
parts that the project ideas touch are:

| Folder | What it is | Ideas |
|---|---|---|
| `gen.pollinations.ai/` | The API: text, image, audio and video generation, and the OpenAI- and Anthropic-style endpoints | Drop-in Ready, One Spec |
| `packages/sdk/` | The JavaScript and TypeScript SDK, with React hooks | One Spec, Build Anywhere |
| `packages/polli-cli/` | The `polli` command-line tool | One Spec, Build Anywhere |
| `packages/mcp/` | The MCP server for AI agents | One Spec, Build Anywhere |
| `operations/app-management/` | How community apps are submitted, checked and listed | Trusted App Catalog |
| `.github/workflows/` | Continuous integration (CI) | Build Anywhere |

## How Pollinations works in the open

- **Public code and issues.** Bugs, plans and reviews happen on GitHub.
- **Tests in CI, without secrets.** When a pull request changes one of the
  areas above, CI runs that area's tests with no secrets, so your pull request
  is tested the same way as a maintainer's.
- **Encrypted configuration stays private.** Production keys are encrypted in
  the repository. ==You never need them for a project idea.==
- **A community on Discord.** Builders show their work and ask questions on
  [Discord](https://discord.gg/k9F7SyTgqn).

## Why we are applying

Pollinations grows through the people who build on it and fix it. The project
ideas are real work that the maintainers need done: making the API behave
exactly as developers expect, keeping our own clients in step, making the app
catalog dependable, and making the code work on every desktop. A contributor
who does one of them ends up knowing a large part of Pollinations, and we hope
they stay. The evidence behind this application is on
[Why Pollinations](/why-pollinations/).
