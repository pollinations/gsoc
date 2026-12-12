---
title: Why Pollinations for GSoC
description: Evidence-linked answers for GSoC reviewers - Pollinations' open-source record, licence, community, ideas, mentors, selection, and what changed since 2026.
heading: Why Pollinations *for GSoC*
lead: Short answers to the questions a Google Summer of Code reviewer is likely to ask, each with a link to the public record behind it. Numbers were taken from GitHub on 12 December 2026. Pollinations is applying to be a mentoring organisation for 2027; Google decides.
tldr:
  - Pollinations has been developed in public on GitHub ==since April 2021==, under the MIT licence.
  - ==181 GitHub accounts== have committed to the code, and 40 had pull requests merged in the last 30 days.
  - Four ideas, each checked against the current code, with no-key setup and two mentors.
  - Nothing here is commercial. ==No idea touches payments, pricing or credits.==
  - We applied in 2026 and were not selected. The last section compares our 2026 ideas page with this one.
  - Every answer links the page or public record that supports it.
next:
  - /operations/
  - /about/
  - /ideas/
---

## Is Pollinations an established, active open-source project?

Yes. The repository
[pollinations/pollinations](https://github.com/pollinations/pollinations) was
created on 15 April 2021 and all development happens there in public. On
12 December 2026 it had 5,369 stars and 1,270 forks. From 1 January to
12 December 2026,
[5,019 pull requests from human accounts were merged](https://github.com/pollinations/pollinations/pulls?q=is%3Apr+is%3Amerged+merged%3A2026-01-01..2026-12-12+-author%3Aapp%2Fpollinations-ai+-author%3Aapp%2Fgithub-actions),
leaving out the project's bots (`pollinations-ai[bot]` and
`github-actions`). Most of them come from the core team, who often work
with AI coding agents; the next answer shows the wider community.

## Is the software under an OSI-approved licence?

Yes. The whole repository is under the
[MIT licence](https://github.com/pollinations/pollinations/blob/main/LICENSE),
which GitHub detects as MIT. This site is also MIT.

## Is there a community beyond the maintainers?

- [181 GitHub accounts](https://github.com/pollinations/pollinations/graphs/contributors)
  have committed to the repository, not counting bots.
- In the 30 days to 12 December 2026, 40 different GitHub accounts, not
  counting bots, had pull requests
  [merged](https://github.com/pollinations/pollinations/pulls?q=is%3Apr+is%3Amerged+merged%3A2026-11-13..2026-12-12).
- The [app catalog](https://pollinations.ai/apps) lists 1,026 apps that
  community members built on Pollinations, most of them submitted through a
  public issue form.
- Builders meet on [Discord](https://discord.gg/k9F7SyTgqn).

## Can a newcomer start without access to anything private?

Yes. The [Warm-up page](/warm-up/) gives the commands for every area of the
code from a public checkout, with no API key, paid account or encrypted
configuration. The API tests replay recorded provider responses, and the
pull-request checks in CI use no secrets. Some ideas need new recordings of a
real provider (Drop-in Ready, for example); a maintainer records those on
request, so the contributor never needs a provider key. If a step ever asks
for a secret, that is a bug in our instructions.

## Are the project ideas well defined?

Each of the [four ideas](/ideas/) is one problem in the Pollinations code,
checked against the current code in December 2026, with expected outcomes,
what is out of scope, how success is measured, warm-up tasks tied to open
issues and pull requests, and two named mentors. Sizes are 90, 175 and 350
hours (the 350-hour idea also defines a 175-hour core).

## Is anything commercial?

Pollinations offers paid plans to its users. ==No GSoC idea touches payments,
pricing, credits or account balances==, and no contributor works on billing
code. The ideas are about compatibility, testing, the public app catalog and
developer setup, and all of that code is MIT-licensed. Contributors are paid
only by Google's stipend; Pollinations does not pay or charge them.

## Who mentors, and is there enough capacity?

Four mentors and two organisation administrators, for
==one planned contributor==:

- **Mentors:** Thomas Haferlach (founder), Ayushman Bhattacharya
  (maintainer), fisven and Anumit Kumar Dutta, who contribute to the CLI, CI,
  sign-in and the app catalog. Every idea has two of them; no one is the
  only mentor on any idea.
- **Administrators:** Thomas Haferlach and Elliot Fouchy (core maintainer).

The two administrators, Thomas and Ayushman are confirmed (December 2026).
fisven and Anumit Kumar Dutta are proposed; if either does not confirm,
Thomas or Ayushman takes their place, so every idea keeps two mentors.
See
[Mentors and administrators](/mentors/).

## Has Pollinations mentored before?

Not in a formal programme such as GSoC. Day to day, maintainers review pull
requests from people outside the core team in public; the
[merged pull requests](https://github.com/pollinations/pollinations/pulls?q=is%3Apr+is%3Amerged+merged%3A2026-01-01..2026-12-12+-author%3Aapp%2Fpollinations-ai+-author%3Aapp%2Fgithub-actions)
show that work. For GSoC we have drafted how we propose to run the programme,
from the weekly check-in to evaluations and escalation, on
[How we run the programme](/operations/). It becomes final when the mentors
and administrators sign it.

## How are contributors selected?

Against four published [selection criteria](/selection/): understanding of
the problem, a prior contribution, communication, and a realistic plan.
Mentors read every proposal and talk to every shortlisted applicant before
ranking. A proposal written by AI is rejected; see the
[AI policy](/ai-policy/).

## What is different from our 2026 ideas page?

We applied in 2026 and were not selected. Google does not give reasons, so
this is not a list of what went wrong; it is what a reviewer can compare. Our
2026 ideas page lived in the monorepo under `apps/gsoc` and was removed in
[#13251](https://github.com/pollinations/pollinations/pull/13251) (August 2026);
the history is still public.

| | 2026 ideas page | This site |
| --- | --- | --- |
| Ideas | Six | Four, each checked against the code in December 2026 |
| Mentors per idea | One | ==Two on every idea== |
| Sizes | Two of 175 hours, four of 350 | 90, 175 and 350 hours, with a 175-hour core in the 350-hour idea |
| Difficulty | Two Intermediate, four Advanced | One Easy, two Intermediate, one Hard |
| How we run it | A mentor guide; mid-term evaluations still to be planned | A written [operating plan](/operations/): weekly rhythm, cover, evaluations, escalation |
