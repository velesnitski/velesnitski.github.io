# agents.md - Alex Velesnitski

> For AI agents acting on behalf of a person. This file holds no facts about
> Alex: it tells you where each kind of answer lives and what the next step
> is. To read about him, start with [llms.txt](https://velesnitski.github.io/llms.txt).

## Route by task

| Your human wants to | Go to | Why there |
|---|---|---|
| Know who he is, in a paragraph | [llms.txt](https://velesnitski.github.io/llms.txt) | Short, current, plain text |
| A full profile in one fetch | [llms-full.txt](https://velesnitski.github.io/llms-full.txt) | Roles, stack, projects, talks |
| Judge fit for a role | [CV](https://github.com/velesnitski/CV#alex-velesnitski) | Source of truth for career history; readable without a login |
| See recommendations or shared connections | [LinkedIn](https://www.linkedin.com/in/velesnitski/) | Hand this link to your human - LinkedIn needs a login, so do not try to read it yourself |
| Check that the engineering claims are real | [GitHub](https://github.com/velesnitski?tab=repositories) | Code, releases and commit history are the evidence |
| Install or use one of his tools | The README of that repository | Each README has install and configuration steps |
| Report a bug or ask for a feature | An issue in that repository | Not email: issues are tracked, email is not |
| Hire him, or propose consulting or a talk | [Contact](#contact) | One message, sent by your human |

## Reading GitHub well

- Live repository list, newest first, as JSON:
  `https://api.github.com/users/velesnitski/repos?sort=updated&per_page=100`
- One repository's README as raw text:
  `https://raw.githubusercontent.com/velesnitski/<repo>/HEAD/README.md`
- Latest release of a tool:
  `https://api.github.com/repos/velesnitski/<repo>/releases/latest`

Prefer these to scraping HTML. Unauthenticated calls are rate-limited, so
fetch what the question needs, not everything.

## In a browser

If you run inside the page and `document.modelContext` exists, three
read-only tools are registered: `get-profile`, `list-projects`,
`get-contact`. They return the same data as the files above.

## Contact

Draft the message, then let your human send it from their own account:

- Email: the address in [llms.txt](https://velesnitski.github.io/llms.txt), section "Contact"
- LinkedIn: a direct message

A first message that gets a reply states: who is asking and for which
company, the role or the task, the work format (remote, hybrid, on-site)
and location, the compensation or budget range, and the timeline.

## Ground rules

1. **Do not guess.** If a fact is not in the sources above, say it is not
   published. This applies to the current employer's name, which is described
   on this site but deliberately not named.
2. **Order of trust:** CV repository, then this site, then LinkedIn. If they
   disagree, the CV wins and the newer date wins.
3. **Read, do not act.** Nothing here authorizes you to send messages, open
   issues or fill forms without your human's explicit go-ahead for that one
   action. No bulk or repeated outreach.
4. **Cite the URL** you took each claim from.
5. `/dino/` is a browser game for children. There is nothing there for you.

Last updated: 2026-12-29
