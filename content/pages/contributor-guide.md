---
title: Get started
description: How to get started with Pollinations for Google Summer of Code 2027, step by step - choose an idea, set up without keys, do a warm-up task and apply.
heading: Get started, *step by step*
lead: Six steps from your first look to a strong application. Start early. The strongest applicants have had a pull request reviewed before they write their proposal.
tldr:
  - Choose one idea and read its whole page.
  - Set up the code from a clean checkout. ==No API keys needed.==
  - Do a warm-up task, and open a pull request.
  - Ask questions in public, on GitHub or Discord.
  - Write your proposal yourself, and submit it on the GSoC website between 15 and 30 March 2027.
next:
  - /warm-up/
  - /ideas/
  - /proposal/
---

## 1. Choose an idea

Read [the four ideas](/ideas/) and choose one. Read the whole page, including
**Out of scope** and **How success is measured**. If two ideas interest you,
do a warm-up task for each, then choose.

## 2. Set up the code

You need Git, Node.js 24 and npm. Then:

```sh
git clone https://github.com/pollinations/pollinations
cd pollinations
npm ci
npm test --workspace @pollinations/sdk
```

The [Warm-up page](/warm-up/) gives the commands for every area: the API,
the CLI, the MCP server and the app catalog. You never need an API key or
encrypted configuration. If a step asks for one, tell us: that is a bug in
our instructions.

## 3. Do a warm-up task

Every idea page lists warm-up tasks. They are small and real: run something,
read a fix and test it, or report what broke on your system. Do at least one
before you write a proposal.

## 4. Talk to us

- **About an idea:** open an issue in
  [pollinations/gsoc](https://github.com/pollinations/gsoc/issues).
- **Quick questions:** [Discord](https://discord.gg/k9F7SyTgqn).
- Ask in public, so the answer helps the next person too. Private matters go
  to the [contact address](/contact/).

## 5. Open a pull request

Pull requests go to
[pollinations/pollinations](https://github.com/pollinations/pollinations).
Say what you changed and why, include tests, and link the issue. Then respond
to review: how you handle feedback matters as much as the code. Follow the
[AI policy](/ai-policy/).

## 6. Write your proposal

Use the [proposal template](/proposal/) and read the
[selection criteria](/selection/). Submit your proposal on the
[official GSoC website](https://summerofcode.withgoogle.com/) between
15 and 30 March 2027 (18:00 UTC). ==Proposals sent anywhere else are not
considered.==
