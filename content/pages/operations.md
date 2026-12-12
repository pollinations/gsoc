---
title: How we run the programme
description: How Pollinations plans to run Google Summer of Code 2027 - who does what, each phase, weekly check-ins, mentor cover, evaluations, escalation and after.
heading: How we run *the programme*
lead: How Pollinations plans to run Google Summer of Code 2027, from selection to the end of the programme and after. It follows Google's published responsibilities for organisations, mentors and contributors. ==This is a proposal==: it becomes our commitment only when each mentor and administrator has signed it.
tldr:
  - "Proposed: one contributor, two mentors. The primary mentor leads, and the backup takes over during any absence."
  - ==Every week: a call with the primary mentor, and a short written progress report.==
  - "Proposed: if work falls behind, we say so early, in writing, and agree a recovery plan before any evaluation."
  - Escalation runs from the primary mentor to the backup mentor, the organisation administrators, then Google.
  - "Proposed: no contributor needs a provider key; maintainers record any new test fixtures."
next:
  - /mentors/
  - /timeline/
  - /why-pollinations/
---

## Who does what

| Role | Who | Responsible for |
|---|---|---|
| Primary mentor | Named on each [idea page](/ideas/) | Planning the work with the contributor, the weekly call, review of every pull request, and Google's evaluations |
| Backup mentor | Named on each idea page | Reading every weekly report, joining a call every other week, reviewing, and taking over whenever the primary mentor is away |
| Organisation administrators | Thomas Haferlach and Elliot Fouchy (proposed) | Communication with Google, deadlines, evaluation oversight, mentor cover, and any concern a contributor raises |
| Contributor | Selected by Google's process | The agreed plan, a weekly report, asking for help early, and following the [Code of Conduct](/code-of-conduct/) |

Drop-in Ready is co-mentored: both mentors share the primary role, and
either one covers for the other.

A mentor does not rank or select an applicant they have a personal or
working relationship with outside Pollinations; another mentor takes their
place for that proposal.

## The programme, phase by phase

| Phase | Dates (2027) | What happens |
|---|---|---|
| Before applications | Now – 14 March | Applicants set up the code, do warm-up tasks and ask questions in public. Mentors answer and review. |
| Applications | 15 – 30 March | Applicants submit proposals on the GSoC website. Mentors may comment on a shared draft before then, not on the final text. |
| Selection | April | Mentors read every proposal against the [selection criteria](/selection/), talk to shortlisted applicants and rank them. Google announces results on 29 April. |
| Community bonding | 29 April – 23 May | The contributor and both mentors write the plan: milestones, the weekly call time and the first pull request. ==Both mentors and the contributor sign off the plan before coding starts.== |
| Coding | From 24 May | Weekly calls and reports, small pull requests, reviews. |
| Midterm | 5 – 9 July | Mentors evaluate the contributor, and the contributor evaluates the mentors, on Google's forms. |
| Final | 16 – 30 August | The contributor submits the final work product; mentors and contributor complete the final evaluations. |
| Extended projects | To 1 November | The same weekly rhythm, if an extension is agreed with Google before its deadline. |

## Every week

- **A call** of about 30 minutes with the primary mentor, at a time that suits
  both time zones. The backup mentor joins every other week.
- **A written progress report** from the contributor, posted in a public
  issue in [pollinations/gsoc](https://github.com/pollinations/gsoc/issues),
  using the template below. Both mentors read it.
- **Reviews.** Mentors aim to review a pull request within two working days.
  Small pull requests are reviewed faster than large ones.
- **Questions** go to the public issue or to Discord, so the backup mentor and
  others can help too. Between calls a mentor replies within two working days.

### Weekly report template

```text
Week N: <dates>
Done: what you finished, with links to pull requests.
Next: what you plan for next week.
Blocked: anything stopping you, and what you need.
Hours: roughly how many hours you worked.
```

## Mentor cover

- Each mentor tells the other, and the administrators, about planned absences
  at least a week ahead.
- During an absence the backup mentor runs the weekly call and reviews.
- If a mentor has to step back, the administrators find a replacement who
  knows the code, and tell the contributor and Google.

## Evaluations

- **No surprises.** If work falls behind the agreed plan, the primary mentor
  says so in writing at the next weekly call, well before an evaluation.
- **A recovery plan.** Contributor and mentors agree, in writing, what will be
  done by when. The plan may cut scope; it never adds work to catch up.
- **Fair evaluations.** Evaluations judge progress against the agreed plan,
  not against the original proposal. ==No contributor fails an evaluation
  without a written warning first.==
- **Who decides.** The primary mentor submits the evaluation after talking to
  the backup mentor. If the two disagree, an administrator decides. If a
  mentor cannot submit it in time, an administrator does.
- **What a fail means.** Under Google's rules a failed evaluation ends the
  contributor's participation, so a fail is the last step, never a warning.
- **Both directions.** The contributor evaluates the mentors at the midterm
  and at the end, on Google's forms.

## A contributor who goes silent

1. A missed call or report: the primary mentor follows up the same day.
2. After three working days with no reply: the backup mentor and an
   administrator write to the contributor.
3. After seven days with no reply: the administrators contact Google and
   follow its guidance.

During community bonding, if a contributor cannot take part, the
administrators can ask Google to remove them from the programme, as Google's
rules allow.

## Escalation and conduct

1. Raise a concern with the primary mentor.
2. If that doesn't resolve it, or the concern is about that mentor: the backup
   mentor.
3. Then the organisation administrators, at
   [hello@pollinations.ai](mailto:hello@pollinations.ai), with "GSoC" in the
   subject. A concern about one administrator goes to the other
   administrator.
4. Then Google's programme team, at
   [gsoc-support@google.com](mailto:gsoc-support@google.com).

Code of Conduct reports go to the administrators the same way; see the
[Code of Conduct](/code-of-conduct/). The administrators report any breach of
Google's Program Rules to Google.

## Access and secrets

The contributor works from a public checkout: the API tests replay recorded
provider responses, and the pull-request checks in CI use no secrets. When
an idea needs new recordings of a real provider (Drop-in Ready does), the
contributor writes the test and a maintainer records the response, so the
contributor never needs a provider key. Nobody in the programme is asked to
share a key, and no contributor is given access to production.

## After the programme

- The contributor's merged work stays in the main repository with their
  name on it, and the final report links to it.
- 30 and 90 days after the end, a mentor checks in with the contributor and
  follows up any work left open.
- Contributors who want to keep working on their area are welcome to, with
  the same review as any other contributor.
- Mentors and administrators write a short public retrospective: what went
  well and what to change next year.

## What this is based on

- Google's [mentor guide](https://google.github.io/gsocguides/mentor/) and
  [Program Rules](https://summerofcode.withgoogle.com/rules).
- The official [2027 timeline](https://developers.google.com/open-source/gsoc/timeline);
  see our [Timeline page](/timeline/).
