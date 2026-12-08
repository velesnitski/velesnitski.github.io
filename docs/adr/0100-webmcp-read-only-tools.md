# ADR 0100: WebMCP - read-only tools for in-browser agents

Date: 2026-12-08
Status: accepted
Follows ADR 0099 (agent readiness), which deferred the "act" layer.

## Context

ADR 0099 made the page legible to agents (JSON-LD, llms.txt, Markdown
mirror) and parked the "act" surface, because an MCP server for a static
personal page was too heavy. WebMCP is a draft web standard that lets a page
register tools for an agent running in the browser through
`document.modelContext.registerTool()` - no backend, which fits GitHub Pages.
As of this record it works only in Chrome behind a flag
(`chrome://flags/#enable-webmcp-testing`), so this is an experiment, not a
feature visitors will notice.

## Decision

Add `assets/js/webmcp.js`, loaded with `defer` at the end of `index.html`.
It registers three tools, all `readOnlyHint: true`:

- `get-profile` - role, summary, skills, languages.
- `list-projects` - open-source projects, optional `query` keyword filter.
- `get-contact` - the public email and profile links.

Rules it follows:

- **No fourth copy of the facts.** Profile and contact are read from the
  page's JSON-LD `Person`; projects are parsed from `/llms.txt` (fetched
  once, on first use). ADR 0099's "update the three files together" rule is
  unchanged.
- **Cannot break the page.** Feature-detected, wrapped in `try/catch`,
  registration rejections swallowed, no DOM writes, and a separate file so
  even a parse error stays contained. Without the API it returns on the
  first line.
- **Nothing that acts for the user.** No contact form, no navigation, no
  tools on `/dino`. Only data the page already publishes.

## Verification

Headless Chrome 158 against a local server: without the API the page is
unchanged with zero errors; with a stubbed `modelContext` all three tools
return the expected data; with `--enable-features=WebMCP` the real API lists
all three tools and executes them.

## Consequences

- The spec is a draft: names and shapes may change, and this file may need
  a follow-up or removal. It is one file and one `<script>` tag to delete.
- No effect is expected on agent-readiness scan scores until scanners look
  for WebMCP.
