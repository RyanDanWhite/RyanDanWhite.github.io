# Refreshing the Projects section

Ryan asks for this periodically. The goal is to keep each card in `data/projects.js` true and current without leaking anything private. Follow these steps in order.

## 1. Gather facts per project

Each card has a `source` field that says where its facts come from.

| Card | `source` | Where to read |
|---|---|---|
| CMDB remediation pipeline | `Ryan` | No folder. Facts come from Ryan directly. Ask him what changed. |
| RDWNET GitOps homelab | `RDWNET` | `README.md`, `homelab/TODO.md`, the newest entries in `homelab/documents/DECISIONS.md`. The household budget lives here now (it replaced the separate finance project), so describe it here and never show amounts. |
| A game studio of two | `opal_game` | `README.md`, "Where we are" in `docs/ROADMAP.md`, the newest entry in `docs/PLAYTESTS.md` |
| Hardware tinkering | `hardware_tinkering` | `inventory.md` and the `*-plan.md` build plans. Say "live" only for what a plan or Ryan confirms is working. |
| This site | `RyanDanWhite.github.io` | This repo's README and recent commits |

The folders are on Ryan's PC (paths are in Claude's project memory, not here). Claude reaches them through the project's approved device folders. They are read-only for this job: never edit another project's files.

For each project, note:

- **What it is** (one line). This becomes the `tagline`.
- **The problem and the outcome** (two or three sentences). This becomes the `description`.
- **What's new or next** (one line), if anything changed since the card's `updated` date. This becomes the `highlight`.
- **Status:** one of `Live`, `Active`, `Building`, `Playtesting`, `Ongoing`, `Planning`, `Paused` or `Archived`.
- **Tags:** up to 6 tools, techniques or topics. Prefer recruiter-searchable skills such as "Star schema" or "GitOps".
- **Links:** public URLs only. Most of these repos are private, so usually none.

Then set `updated` to today's date.

## 2. Public-safety rules

The site is public and recruiter-facing. A card describes **what the project does and the skills it shows**, never how a private system is wired.

Never publish any of these:

- IP addresses, internal hostnames, or RDWNET service names (the only allowed host is `home.rdwnet.org`, in `data/links.js`)
- Employer, client, product or application names from work projects. Use generic terms: "the CMDB", "the backup system", "cloud and virtualization platforms", "endpoint management".
- Family members' names. The game card says "my daughter".
- Account names, keys, secrets, or financial readings and positions
- Anything a project's own docs mark as private

When in doubt, leave it out and ask Ryan.

## 3. Check and ship

```sh
node scripts/check-public.mjs --deny "<private terms>"
```

The private terms (family and employer names) are kept in Claude's project memory, not in this public repo. The script checks the card schema and scans the data files and the About text for IP addresses, internal hostnames, banned product names and those private terms. Fix anything it reports.

Then preview the page (desktop and phone width), open a PR with a short "what changed per card" list, and ask Ryan to confirm any wording you inferred rather than read.
