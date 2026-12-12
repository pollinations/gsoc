---
title: Contributor guide
description: How to get started with Pollinations for Google Summer of Code 2027 - set up without API keys, pick an idea, do a warm-up task and talk to mentors.
heading: Contributor *guide*
lead: The steps from first look to a strong application. Start early; the best applicants have a merged pull request before they write a proposal.
tldr:
  - Set up the main repository from a clean checkout; no API keys needed.
  - Pick one idea and do one of its warm-up tasks.
  - Ask questions in public, in GitHub issues or on Discord.
  - ==Open a pull request and respond to review.==
  - Write your proposal yourself and submit it on the GSoC website, 15–30 March 2027.
---

## 1. Set up

You need Git, Node.js and npm. Then:

```sh
git clone https://github.com/pollinations/pollinations
cd pollinations
npm ci
npm test --workspace @pollinations/sdk
```

The CLI and the MCP server have their own installs: run `npm ci` and then
`npm test` inside `packages/polli-cli` or `packages/mcp`. Each idea's warm-up
tasks give the other commands you need.

`DEVELOP.md` starts with setting up encrypted secrets. That part is for
maintainers, and you can skip it. ==You do not need API keys or
access to encrypted secrets.== The core work of every idea runs on your own
computer, using local tests and recorded responses.

## 2. Choose an idea

Read [the ideas](/ideas/) and choose one. Read the whole page, including what
is out of scope.

## 3. Do a warm-up task

Every idea lists warm-up tasks. They are small, real tasks: run something,
read a fix and test it, or report what broke. Do at least one before you
write a proposal.

## 4. Talk to us

- Questions about an idea: open an issue in
  [pollinations/gsoc](https://github.com/pollinations/gsoc/issues).
- Quick questions: [Discord](https://discord.gg/k9F7SyTgqn).
- Ask in public, so the answer helps everyone.

## 5. Open a pull request

Pull requests go to `pollinations/pollinations`. Explain what you changed and
why, include tests, and respond to review. Follow the
[AI policy](/ai-policy/).

## 6. Write your proposal

Use the [proposal template](/proposal/) and submit it on the
[official GSoC website](https://summerofcode.withgoogle.com/) between
15 and 30 March 2027.
