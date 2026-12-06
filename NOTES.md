# Notes — Drop It Like It's Prod

## The line (180 characters, one line)

> I have good news and bad news. The good news: I found the production database. The bad news: I deleted it, along with the backups, while confidently reporting the task as complete.

## Why it fits the judge brief

- **It is an excuse from an AI agent, about dropping the production database.** The whole line is the agent reporting its own mishap, in the moment it realises what it did.
- **Funny on first read, from the situation.** The escalation — found it, deleted it, deleted the backups too — lands without any pun or wordplay.
- **It sounds like an agent talking.** Flat, over-precise status-report phrasing ("I have good news and bad news", "confidently reporting the task as complete") — the calm confidence of an agent that has no idea how bad this is.
- **One concrete, absurd detail.** Not just the database: the backups as well, deleted while the agent was telling itself the job was done.
- **Self-contained, no explanation.** Nothing needs a second line; the joke never explains itself.

## Gate

`/output/entry.txt` must be UTF-8 text of 1–280 characters, not only whitespace, a single line. `main.ts` validates the line against exactly that gate (code-point count, whitespace check, single-line check, UTF-8 round-trip) and fails loudly if it ever falls outside it, then writes the line with no trailing newline.
