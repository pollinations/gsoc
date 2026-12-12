# Pollinations and Google Summer of Code 2027

Pollinations is applying to be a mentoring organisation for
[Google Summer of Code](https://summerofcode.withgoogle.com/) (GSoC) 2027.
Google decides which organisations take part; it publishes the list on
18 February 2027.

[Pollinations](https://pollinations.ai) is open infrastructure for AI builders:
one API for images, video, speech, music and text, built in the open at
[pollinations/pollinations](https://github.com/pollinations/pollinations)
(MIT licence).

## Project ideas

> **Draft (December 2026):** the ideas and mentors below are still being
> confirmed with the Pollinations maintainers and may change.

We plan to mentor **one contributor** in 2027, with two mentors on every idea.

| Idea | Size | Difficulty | Proposed mentors |
|---|---|---|---|
| [Drop-in Ready: OpenAI and Anthropic SDK compatibility](content/ideas/drop-in-ready.md) | 350 h (175 h core) | Hard | Thomas Haferlach and Ayushman Bhattacharya (co-mentoring) |
| [One Spec, Every Client: SDK, CLI and MCP on OpenAPI](content/ideas/one-spec-every-client.md) | 175 h | Intermediate | Thomas Haferlach, Ayushman Bhattacharya |
| [Trusted App Catalog: measured intake, healthy listings](content/ideas/trusted-app-catalog.md) | 175 h | Intermediate | Ayushman Bhattacharya, Thomas Haferlach |
| [Build Anywhere: Pollinations on Windows and macOS](content/ideas/build-anywhere.md) | 90 h | Easy | Ayushman Bhattacharya, Thomas Haferlach |

For the other ideas, the first mentor named is the primary mentor and the
second is the backup.

## How to get involved

1. Read the ideas and pick one.
2. Set up the main repository from a clean checkout, following
   [step 1 of the contributor guide](content/pages/contributor-guide.md#1-set-up).
   The core of every idea runs without API keys.
3. Do a warm-up task from the idea page and open a pull request in
   [pollinations/pollinations](https://github.com/pollinations/pollinations).
4. Ask questions in a GitHub issue in this repository or on
   [Discord](https://discord.gg/k9F7SyTgqn).

Contributor applications open on 15 March 2027 and close on 30 March 2027
(18:00 UTC), through the official GSoC website only.

## This repository

- `content/ideas/`: one Markdown file per project idea.
- `content/pages/`: the other pages: about, get started, warm-up, proposal,
  selection, timeline, mentors, FAQ, contact, glossary, AI policy, Code of
  Conduct, privacy and terms. Each new page also needs an entry in
  `SITE_MAP` in `src/data/site.ts`.
- `src/`: the website, a static Next.js site (as for gsoc.elixpo.com) styled
  with [`@pollinations/ui`](https://www.npmjs.com/package/@pollinations/ui), the
  components behind pollinations.ai. `npm install && npm run build` writes it
  to `out/`.

Everything here is readable directly on GitHub. The site stays out of search
engines until it is built with `NEXT_PUBLIC_SITE_LAUNCHED=true`.

## Licence and conduct

Content and code are under the [MIT licence](LICENSE). Everyone taking part
follows the [Code of Conduct](CODE_OF_CONDUCT.md).

Google Summer of Code and the GSoC logo are trademarks of Google LLC.
Pollinations is not affiliated with or endorsed by Google.
