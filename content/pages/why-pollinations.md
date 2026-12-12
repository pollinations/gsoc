---
title: Why Pollinations for GSoC
description: Evidence-linked answers for GSoC reviewers - Pollinations' open-source record, licence, community, ideas, mentors, selection, and what changed since 2026.
heading: Why Pollinations *for GSoC*
lead: Short answers to the questions a Google Summer of Code reviewer is likely to ask, each with a link to the public record behind it. Numbers were taken from GitHub on 12 December 2026. Pollinations is applying to be a mentoring organisation for 2027; Google decides.
tldr:
  - Pollinations has been developed in public on GitHub ==since April 2021==, under the MIT licence.
  - "In 2026 so far: 6,705 merged pull requests and 5,503 closed issues. 40 GitHub accounts had pull requests merged in the last 30 days."
  - Four ideas, each checked against the current code, with no-key setup and two mentors.
  - ==We applied in 2026 and were not selected.== The last section says what we changed.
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
12 December 2026 it had 5,369 stars and 1,270 forks. In 2026 so far,
[6,705 pull requests were merged](https://github.com/pollinations/pollinations/pulls?q=is%3Apr+is%3Amerged+merged%3A2026-01-01..2026-12-12)
and
[5,503 issues were closed](https://github.com/pollinations/pollinations/issues?q=is%3Aissue+is%3Aclosed+closed%3A2026-01-01..2026-12-12).

## Is the software under an OSI-approved licence?

Yes. The whole repository is under the
[MIT licence](https://github.com/pollinations/pollinations/blob/main/LICENSE),
which GitHub detects as MIT. This site is also MIT.

## Is there a community beyond the maintainers?

- GitHub counts
  [202 contributors](https://github.com/pollinations/pollinations/graphs/contributors)
  to the repository.
- In the 30 days to 12 December 2026, 40 different GitHub accounts, not
  counting bots, had pull requests
  [merged](https://github.com/pollinations/pollinations/pulls?q=is%3Apr+is%3Amerged+merged%3A2026-11-13..2026-12-12).
- The [app catalog](https://pollinations.ai/apps) lists 1,026 apps that
  community members built on Pollinations and submitted through a public
  issue form.
- Builders meet on [Discord](https://discord.gg/k9F7SyTgqn).

## Can a newcomer start without access to anything private?

Yes. The [Warm-up page](/warm-up/) gives the commands for every area of the
code from a public checkout, with no API key, paid account or encrypted
configuration. The API tests replay recorded provider responses, and CI runs
the tests without secrets. If a step ever asks for a secret, that is a bug in
our instructions.

## Are the project ideas well defined?

Each of the [four ideas](/ideas/) is one problem in the Pollinations code,
checked against the current code in December 2026, with expected outcomes,
what is out of scope, how success is measured, warm-up tasks tied to open
issues and pull requests, and two named mentors. Sizes are 90, 175 and 350
hours (the 350-hour idea also defines a 175-hour core). No idea touches
payments, pricing or account balances.

## Who mentors, and is there enough capacity?

Four proposed mentors and two proposed organisation administrators, for
==one planned contributor==:

- **Mentors:** Thomas Haferlach (founder), Ayushman Bhattacharya
  (maintainer), fisven and Anumit Kumar Dutta, who contribute to the CLI, CI,
  sign-in and the app catalog. Every idea has two of them; no one is the
  only mentor on any idea.
- **Administrators:** Thomas Haferlach and Elliot Fouchy (core maintainer).

Names are still being confirmed (December 2026). See
[Mentors and administrators](/mentors/).

## Has Pollinations mentored before?

Not in a formal programme. Pollinations reviews and merges pull requests from
outside contributors every week, in public, as the numbers above show. For
GSoC we have written down how we will run the programme, from the weekly
check-in to evaluations and escalation, on
[How we run the programme](/operations/).

## How are contributors selected?

Against four published [selection criteria](/selection/): understanding of
the problem, a prior contribution, communication, and a realistic plan.
Mentors read every proposal and talk to every shortlisted applicant before
ranking. A proposal written by AI is rejected; see the
[AI policy](/ai-policy/).

## What changed since 2026?

We applied in 2026 and were not selected. Since then:

- **Ideas checked against the code.** Every idea was checked against the
  current repository and narrowed to one problem with measurable outcomes.
  Ideas that the code had already solved were dropped.
- **A written no-key setup.** The [Warm-up page](/warm-up/) gives every
  command an applicant needs, and none of them needs a secret.
- **Sizes that fit the work.** One idea of 90 hours, two of 175 and one of
  350, so applicants can choose a size that suits them.
- **More people, one contributor.** Four mentors and two administrators,
  two mentors on every idea, and we ask for one slot.
- **A written operating plan.** [How we run the programme](/operations/)
  sets out the weekly rhythm, mentor cover, evaluations and escalation.
