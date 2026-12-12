---
title: "Trusted App Catalog: measured intake, healthy listings"
slug: trusted-app-catalog
order: 3
theme: Community tooling
size_hours: 175
difficulty: Intermediate
primary_mentor: Circuit-Overtime
backup_mentor: fisventurous
repository: https://github.com/pollinations/pollinations
setup: /warm-up/
summary: Measure how often app submissions are misread or wrongly pre-reviewed, fix what the numbers show, and flag listed apps that stop working.
in_short: Over 1,000 community apps are listed on Pollinations. Measure how often app intake gets a submission wrong, fix the biggest causes, and flag listed apps that stop working.
skills:
  - JavaScript (Node.js)
  - Markdown parsing
  - GitHub Actions
  - Working with real data
related_issues:
  - "21848 App submission parser treats ### headings inside fenced code blocks as form fields"
---

## Description

Community members submit apps they built with Pollinations through a GitHub
issue form. A workflow parses the form
(`operations/app-management/ingestion/submission.js`) and validates it
(`validate-submission.js`: required fields, screenshot, duplicates). An AI
pre-review then checks the live app, and a maintainer makes the final call.
Approved apps go into the catalog (`operations/app-management/app.json`).

The catalog holds over 1,000 apps, and ==nobody knows how often intake gets
things wrong==. The parser splits the form on `###` headings, so a submission
with a code block can be misread (#21848). Pre-review has rejected a sign-in
method the docs recommend (#21603, since fixed). After publishing, two
scheduled workflows refresh screenshots and usage figures
(`apps-keepalive-screenshots.yml`, `apps-update-metrics.yml`). Nothing checks
that a listed app still works, so broken entries are removed by hand.

**Impact.** Submitters get faster, fairer answers, reviewers spend less time
on round-trips, and visitors find apps that work.

## Expected outcomes

- A replay set built from past submission issues and their final outcomes.
- Measured error rates for the parser on that set, reported in CI so every
  change shows its effect. Pre-review is scored from its saved outputs (its
  comments on past issues), ==never by calling the AI in CI==.
- A Markdown-aware form parser, unless a fix for #21848 has already covered
  the class.
- The catalog's existing listing rules that are simple facts (for example,
  that the app's link loads or, without one, that its repository exists)
  checked by plain, tested
  code instead of the AI. The rules themselves are the maintainers' policy
  and do not change; the AI pre-review keeps the parts that need judgement.
- A scheduled catalog health check: ==each published app's link still
  loads==. Broken entries are flagged for a reviewer, never removed
  automatically.

## Stretch goals

- Near-duplicate detection for new submissions.
- A short public guide on why submissions get "needs info", built from the
  measured data.

## Out of scope

- Quests, rewards and payouts. ==The contributor does not work on the reward
  path.== The parsing of the Quest field, the `byop` field and
  `run-publication.sh` stay exactly as they are: the first pull request adds
  tests that pin their current behaviour, and any later change that alters
  them fails CI.
- Branding rules, such as which badge an app must show.
- Model access tiers and pricing.
- Who approves an app; that stays with maintainers.
- New user interface.

## How success is measured

- The replay set and error rates run in CI without secrets.
- Error rates on the replay set go down, and the change is shown in CI.
- The health check runs on a schedule and opens one clear report, not one
  issue per app.

## Warm-up tasks

1. Run `node --test operations/app-management/ingestion/submission.test.js`
   from a clean checkout.
2. Read `submission.js` and explain how a form becomes a submission object.
3. Take a real submission body that contains a code block (see #21848), write a
   failing parser test from it, and discuss the fix on the issue.

## Terms used on this page

- **Issue form**: a GitHub issue template with fixed fields.
- **Pre-review**: an automatic first check before a maintainer looks.
- **Replay set**: real past inputs saved so tests can run them again.
- **Catalog**: the public list of community apps.
