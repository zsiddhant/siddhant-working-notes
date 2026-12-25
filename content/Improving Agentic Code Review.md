---
title: Agentic Code Review
description:
tags:
  - codereview
  - ai
draft: false
---

A team's code review rules are usually conveyed verbally, or people just learn them on the job. If you ask anyone to document them, there will usually be a lot of gaps. But some of those rules are already written down in your old PR comments, and you can use them to generate a first `REVIEW.md` for your agentic code review.

# Background

I found Addy Osmani's article, [How the Claude Code team does code review](https://x.com/addyosmani/status/2114604912520921136), extremely insightful. At the scale Claude is running, the effectiveness of the review becomes quite important. One of the things I found most interesting was in the Pre-PR Verification section:

> REVIEW.md -- The file where code owners tell the reviewer what matters in their part of the code. We separately verify whether the reviewer is actually following these guidelines. Good ones are brief and focus on:
> 
> Defining project failure (the docs should not lie; the config should not misroute) Limiting nitpicking Defining ignored paths Requiring file + line reference, not guessing filenames Requiring top-level summary including count and clear statement of "no issues"

If you think about it, we are basically defining the review practices that the team or project follows.

For example:
1. Never use JOIN in SQL queries.
2. Never emit high-cardinality keys to metrics.
3. Always review the read layer.

# Generating REVIEW.md from old PRs

One approach is to build a script that scans the last 6 months of PRs from your project and pulls out all the comments made by humans. Keep only the comments that led to a code change. Then feed these comments, and the fixes made for them, to the model to generate a `REVIEW.md`, which can act as a starting point for your agentic code review.

The generated file should not go straight to the agent. Raise it as a PR, so the whole team can review and approve it. This is also the place to add the rules that were only ever conveyed verbally, because the script can't find those.

I have tried this script, but I didn't measure the results, so I don't have data to prove it works yet. To check it, I would track how many of the agent's comments get accepted.

# An example to start from

`REVIEW.md` is freeform Markdown, so there is no fixed format. You could start from this example in the [Claude Code docs](https://code.claude.com/docs/en/code-review-customize#use-review-md-for-review-only-rules):

```
# Review instructions

## What Important means here

Reserve Important for findings that would break behavior, leak data,
or block a rollback: incorrect logic, unscoped database queries, PII
in logs or error messages, and migrations that aren't backward
compatible. Style, naming, and refactoring suggestions are Nit at
most.

## Cap the nits

Report at most five Nits per review.

## Do not report

- Anything CI already enforces: lint, formatting, type errors
- Generated files under `src/gen/` and any `*.lock` file
- Test-only code that intentionally violates production rules

## Always check

- New API routes have an integration test
- Log lines don't include email addresses, user IDs, or request bodies
- Database queries are scoped to the caller's tenant
```