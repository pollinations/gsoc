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
setup: https://github.com/pollinations/pollinations/blob/main/DEVELOP.md
summary: Prove that Pollinations' OpenAI- and Anthropic-style endpoints behave like the real ones, using the official SDKs as the test oracle, and fix the drift the matrix finds.
in_short: Pollinations offers OpenAI- and Anthropic-style endpoints so existing SDKs and agent tools can use it. Build the test matrix that shows those tools really work, and fix what it catches.
skills:
  - TypeScript
  - HTTP streaming (Server-Sent Events)
  - The OpenAI and Anthropic APIs
  - Test design
related_issues:
  - "21528 Responses-to-Chat streaming adapter emits DONE for contradictory terminal states"
  - "21537 Buffered Responses adapter loses the final SSE event"
---

## Description

Pollinations serves three API shapes that other ecosystems already know:
OpenAI Chat Completions (`/v1/chat/completions`), OpenAI Responses
(`/v1/responses`) and Anthropic Messages (`/v1/messages`). That lets people
use the official SDKs and agent tools they already have. A translation layer
in `gen.pollinations.ai` maps between these shapes and the providers behind
them (`src/text/responses/adaptedChat.ts`, `src/text/messages/translate.ts`,
`src/text/responses/chatResponse.ts`).

That layer is hard to get right, and the same kinds of bugs keep arriving:
streams that end with the wrong final event, lost final events, reasoning turns
that agents send back being rejected, refusals being dropped. Gen already has
large unit tests for each adapter. What it lacks is a check from the
*client's* side: does the official SDK, used the normal way, get what it
expects? In this project the official SDK is the **test oracle**: if the SDK
accepts our reply and returns the right result, the test passes. Any difference
from the real API is called **drift**.

**Impact.** Developers can point their existing tools at Pollinations and
trust them to work. Every fix stays fixed, because the matrix fails the moment
it regresses.

## Expected outcomes

- A compatibility matrix that drives gen with the official `openai` and
  `@anthropic-ai/sdk` clients over recorded provider responses, so no API key is
  needed. It runs in replay-only mode (`TEST_VCR_MODE=replay-only`), so a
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

1. Set up the repository from a clean checkout following `DEVELOP.md`, and run
   the gen text tests (`npx vitest run test/text` in `gen.pollinations.ai`).
2. Read `test/text/responsesChatAdapter.test.ts` and explain how one streamed
   response is turned into Chat Completions events.
3. Read an open adapter fix, such as pull request #21529 (for #21528) or #21538
   (for #21537). Write a test that fails without it, and comment on whether it
   fixes the whole class of bug or one case.

## Terms used on this page

- **SDK**: a library a company ships for calling its API.
- **Test oracle**: the thing that decides whether a test passed. Here it is
  the official SDK.
- **Server-Sent Events (SSE)**: how a server streams a reply in small events.
- **Adapter**: code that converts one API shape into another.
- **Recorded responses**: saved provider replies that tests play back, so no
  key is needed.
