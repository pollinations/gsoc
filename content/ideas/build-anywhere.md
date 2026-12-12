---
title: "Build Anywhere: Pollinations on Windows and macOS"
slug: build-anywhere
order: 4
theme: Contributor experience, portability
size_hours: 90
difficulty: Easy
primary_mentor: Circuit-Overtime
backup_mentor: fisventurous
repository: https://github.com/pollinations/pollinations
setup: /warm-up/
summary: Make Pollinations install and pass its SDK, CLI and MCP tests on Windows and macOS as well as Linux, and keep it that way with scheduled checks.
in_short: Many first-time contributors use Windows or a Mac, but Pollinations is only tested on Linux. Make the repository work for them on day one, and keep it working.
skills:
  - Node.js and npm workspaces
  - Shell and PowerShell basics
  - GitHub Actions
related_issues:
  - "20432 No workflow runs on Windows, so the Windows-only test failures stay invisible"
---

## Description

Pollinations is developed and tested on Linux. Its pull-request checks run only
on Linux, so ==problems on Windows and macOS go unnoticed until a contributor
hits them==.

In the autumn of 2026, seven Windows-only test failures were reported and
fixed one at a time. The causes were file permissions, path separators and
shell assumptions (#17782, #17793, #19659, #19853, #20430, #20431, #20458).
Issue #20432 asks for a Windows workflow, and an open pull request (#20475)
proposes a first Windows smoke test. Start from it. If it merges before the
summer, the project covers what it leaves out: macOS, the client test suites
and the schedule.

**Impact.** A newcomer on Windows or a Mac can clone, install and run the
tests on their first day, and maintainers find out about a portability problem
before a contributor does.

## Expected outcomes

- The install and the client test suites (SDK, CLI and MCP) pass on Windows
  and macOS. Every failure is fixed, or documented with a maintainer decision.
- A scheduled workflow, also triggered when setup files change but not on every
  pull request, that runs them on Linux, macOS and Windows.
- `DEVELOP.md` notes anything specific to Windows or macOS.

## Stretch goals

- The gen and enter test suites on Windows and macOS. They run inside
  Cloudflare's workerd runtime, which is harder to port.
- Run the setup in a development container as a fourth option.

## Out of scope

- Deploy, release and production workflows.
- A Windows build of any production service.
- Running the full matrix on every pull request (it would slow CI down).

## How success is measured

- The scheduled workflow is green on all three systems, or each remaining
  failure has an issue and a decision.
- Reintroducing a past Windows bug in a covered package makes the workflow
  fail.

## Warm-up tasks

1. Follow the [Warm-up page](/warm-up/) and `DEVELOP.md` (skipping the
   secrets part) from a clean checkout on your own
   system, and report every step that didn't work.
2. Read pull request #20475 (a Windows smoke test in CI) and comment on what it
   covers and what it leaves out. If it has merged, run the same commands on
   your own system and report any step that behaves differently.
3. Pick one of the past Windows fixes above and explain what assumption broke.

## Terms used on this page

- **Monorepo**: one repository that holds many projects.
- **Runner**: the machine GitHub uses to run a workflow.
- **Scheduled workflow**: checks that run at set times instead of on every
  change.
- **Clean checkout**: a fresh copy of the repository with nothing installed.
