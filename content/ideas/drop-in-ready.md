---
title: "Drop-in Ready: OpenAI and Anthropic SDK compatibility"
slug: drop-in-ready
order: 1
theme: APIs, AI tooling
size_hours: 350
difficulty: Hard
primary_mentor: voodoohop
backup_mentor: Circuit-Overtime
co_mentored: true
repository: https://github.com/pollinations/pollinations
setup: /warm-up/
summary: Prove that the official OpenAI and Anthropic SDKs work unchanged against Pollinations' compatible endpoints, and fix every difference the tests find.
in_short: People already use the official OpenAI and Anthropic libraries. Prove those libraries work unchanged against Pollinations, and fix every place they don't.
skills:
  - TypeScript
  - HTTP streaming (Server-Sent Events)
  - The OpenAI and Anthropic APIs
  - Test design
related_issues:
  - "21528 Responses-to-Chat streaming adapter emits DONE for contradictory terminal states"
  - "21537 Buffered Responses adapter loses the final SSE event (fixed by #21538)"
---

## Description

Pollinations serves three API shapes that other ecosystems already know:
OpenAI Chat Completions (`/v1/chat/completions`), OpenAI Responses
(`/v1/responses`) and Anthropic Messages (`/v1/messages`). That lets people
use the official SDKs and agent tools they already have. A translation layer
in `gen.pollinations.ai` maps between these shapes and the providers behind
them (`src/text/responses/adaptedChat.ts`, `src/text/messages/translate.ts`,
`src/text/responses/chatResponse.ts`).

That layer is hard to get right, and the same kinds of bug keep coming back:
streams that end with the wrong final event, final events that go missing,
reasoning turns that agents send back being rejected, and refusals being
dropped.

Gen already has large unit tests for each adapter, and a few tests already
drive gen with the official `openai` SDK (in `test/text/agents/responses.test.ts`
and `test/text/agents/runtime.test.ts`). What is missing is a systematic check
from the *client's* side, across all three endpoints and both SDKs. ==Does the
official SDK, used the normal way, get what it expects?== Here the official SDK is the **test oracle**: if it accepts our reply
and returns the right result, the test passes. Any difference from the real API
is called **drift**.

**How it differs from One Spec, Every Client.** This idea tests other
companies' SDKs against gen. [One Spec, Every Client](/ideas/one-spec-every-client/)
tests Pollinations' own SDK, CLI and MCP server.

**Impact.** Developers can point their existing tools at Pollinations and
trust them to work. Every fix stays fixed, because the matrix fails the moment
it regresses.

## Expected outcomes

- A compatibility matrix, building on the existing `openai` SDK tests, that
  drives gen with the official `openai` and
  `@anthropic-ai/sdk` clients over recorded provider responses, so ==no API key is
  needed==. It runs in replay-only mode (`TEST_VCR_MODE=replay-only`), so a
  missing recording fails the test instead of calling a live provider.
- Coverage for plain and streamed replies, stream termination, tool calls,
  reasoning turns, refusals and error shapes, on all three endpoints.
- A short written definition of "compatible" for each endpoint, including the
  places where OpenAI and Anthropic behave differently.
- Fixes for the differences the matrix finds, each landed as its own reviewed
  pull request.

The **175-hour core** is the matrix and the written definitions for all three
endpoints, with a first set of fixes. The **350-hour** version takes every
difference the matrix finds through to a merged fix or a recorded maintainer
decision, and adds the Vercel AI SDK as a third client.

## Stretch goals

- A compatibility table generated from the matrix and published in the docs.
- Replaying recorded traffic from popular agent tools as extra cases.

## Out of scope

- Adding or changing model providers, or mapping provider-specific parameters
  (that needs live provider keys).
- New endpoints.
- Billing, usage accounting and pricing.

## How success is measured

- The matrix runs in pull-request CI without secrets.
- Reverting a past adapter fix makes the matrix fail.
- Every endpoint has a documented compatibility definition, and the matrix
  checks it.
- Each difference found is either fixed, or recorded with a maintainer
  decision.

## Warm-up tasks

1. Set up the repository from a clean checkout, as on the
   [Warm-up page](/warm-up/), and run
   the gen text tests (`npx vitest run test/text` in `gen.pollinations.ai`).
2. Read `test/text/responsesChatAdapter.test.ts` and explain how one streamed
   response is turned into Chat Completions events.
3. Review the open adapter fix, pull request #21529 (for #21528). Check whether
   its tests cover the whole class of bug or only one case, and suggest a case
   it misses. Pull request #21538, merged on 12 December, shows what a finished
   fix in this area looks like. If #21529 has merged by the time you read
   this, do the same with its merged tests: find one stream shape they still
   don't cover, and open a pull request that adds a test for it.

## Terms used on this page

- **SDK**: a library a company ships for calling its API.
- **Test oracle**: the thing that decides whether a test passed. Here it is
  the official SDK.
- **Server-Sent Events (SSE)**: how a server streams a reply in small events.
- **Adapter**: code that converts one API shape into another.
- **Recorded responses**: saved provider replies that tests play back, so no
  key is needed.
