---
title: SpecReady for Grok Bots
description: The SpecReady issue template for handing self-contained work to an agent or bot.
---

# SpecReady for Grok Bots

SpecReady is the issue template used to hand work to an agent or bot. Each issue holds the full ask—background, what is already known, constraints, and one clear ending—rather than pointing at a chat thread.

It is a plain Markdown issue template, not a paid service. Drop it into a repository's issue templates or paste it into an issue when you want an agent or bot to work from a single self-contained brief.

## Sections

Fill the four sections in order:

1. **Context** — Why this exists and who it is for.
2. **What's known** — What is already decided, verified, or already done.
3. **Constraints** — What is out of scope, or must not change.
4. **Ending (`Ask` or `Acceptance criteria`)** — How the issue closes.

::: tip Rule
End with exactly one of Ask or Acceptance criteria, never both.
:::

- Use **Ask** when the issue needs one concrete question or request.
- Use **Acceptance criteria** when the issue can be accepted against a checklist.
- Delete the heading you do not use before filing the issue.

## Template

Copy the template below verbatim, including its YAML front matter and HTML comments:

```markdown
---
name: SpecReady
about: Put the substance of the ask in the issue. End with one ask, or acceptance criteria if necessary.
title: ""
labels: []
---

<!--
SpecReady is the internal template for House Forge issues.
Fill Context, What's known, and Constraints, then use exactly one of
Ask or Acceptance criteria — not both. Delete the heading you do not use.
The daily Forge routine files issues in this shape.
-->

## Context

<!-- Why this exists and who it is for. -->

## What's known

<!-- What is already decided or already done. -->

## Constraints

<!-- What is out of scope, or must not change. -->

## Ask

<!-- Exactly one question or request. If the work needs a definition of done instead, delete this heading and use Acceptance criteria below. -->

<!--
## Acceptance criteria

Use this instead of Ask when the issue can be accepted against a checklist. Delete the Ask heading if you use this.

- [ ]
-->
```

## Worked example

This example applies the SpecReady template to the task of adding this `/specready` docs page to `docs.jordanpartridge.us`. Because the work can be accepted against a checklist, it ends with **Acceptance criteria** and omits **Ask**.

::: info Example issue: Add the /specready docs page
#### Context

`docs.jordanpartridge.us` is the public VitePress documentation site for Jordan Partridge's open-source Laravel packages and docs, and `/specready` currently returns 404. Visitors and Grok Bots need a public reference page at `/specready` titled "SpecReady for Grok Bots" that explains the SpecReady issue template and provides the template verbatim.

#### What's known

- The site builds with VitePress from `src/` via `npm run build` (`scripts/sync.mjs` followed by `vitepress build src`) and tests run with `npm test`.
- Top navigation is configured in `src/.vitepress/config.mts`, sidebar groups are defined in `src/.vitepress/site.mts`, and `llms.txt` / `llms-full.txt` are generated from live sidebar pages in `src/.vitepress/discovery.mts`.
- VitePress generates `sitemap.xml` from non-excluded Markdown pages under `src/`.
- Pages without `draft: true` in their front matter are included in the production build.

#### Constraints

- Leave existing pages unchanged.
- Present SpecReady as an issue template for handing work to an agent or bot, not as a paid service.
- Include the SpecReady template verbatim in a copyable code block, preserving front matter and HTML comments.
- Keep private or internal hostnames, IPs, private repository names, tokens, and internal tracker links out of the public repository.
- Open a draft pull request against `main` instead of merging or deploying directly.

#### Acceptance criteria

- A production build serves `/specready` with HTTP 200 and the title "SpecReady for Grok Bots".
- The page covers what SpecReady is, the four sections in order with the single-ending rule, the verbatim template verified against the source file, and one labeled worked example.
- `/specready` appears in the site navigation, `sitemap.xml`, and `llms.txt`.
- `npm test` and `npm run build` pass without weakening or skipping checks.
:::
