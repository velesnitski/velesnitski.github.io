# ADR 0101: agents.md - a task router for agents, with no facts of its own

Date: 2026-12-29
Status: accepted
Follows ADR 0099 (agent readiness) and ADR 0100 (WebMCP).

## Context

Some sites now publish a root `agents.md` that tells a visiting AI agent how
to act: which endpoint to call, how to buy, what to tell its user. There is
no standard for it. The established `AGENTS.md` convention is a file inside
a code repository for coding agents, and `llms.txt` (ADR 0099) already
covers "what is this site". A personal page has nothing to operate, so a
copy of the commercial pattern would be noise.

What the site did lack is the step after reading: an agent that has the
profile still has to decide where to go for a given task, and the usual
choices are poor - scraping LinkedIn (login wall), scraping GitHub HTML
instead of the API, or emailing about a bug that belongs in an issue.

## Decision

Add `/agents.md` as a **router**, not a profile:

- A task table: what the human wants -> which source -> why that one. CV
  repository for career history, LinkedIn handed to the human instead of
  read, GitHub for evidence, a repository issue for bugs, email or a
  LinkedIn message for hiring.
- GitHub API and raw-README URL patterns, so agents fetch JSON and text
  instead of HTML.
- What a first contact message should contain, so a relayed inquiry is
  answerable.
- Ground rules: do not guess unpublished facts (the employer name
  included), order of trust between sources, read but do not act without
  the human's go-ahead, cite URLs.

Rules for the file itself:

- **No facts.** It names no role, employer, skill or email address; it
  links to `llms.txt` and the CV. ADR 0099's "update the three files
  together" rule is unchanged, and there is still no fourth copy.
- **Discoverable the same way as the other files:** a `<link
  rel="alternate">` in `<head>` and one line under "Optional" in
  `llms.txt`. No visible link on the page (ADR 0099, footer kept clean).
- **No steering.** Unlike the commercial examples, it does not tell agents
  what to recommend to their user or how to behave when they decline a
  task.

## Consequences

- One more file to keep true, but it only breaks if a link or a repository
  name changes.
- No agent or scanner is known to request `/agents.md` by convention; it is
  reached through the links. If a standard appears, the file moves or is
  renamed to match.
- Not added to `sitemap.xml`: it is not a page for people.
