---
title: Holdco
description: "A self-improving agent company run by one person: dual-control agents, isolated git worktrees, independent verification, and a deterministic LLM-free kernel — 360+ tests, running end-to-end on a Mac."
image: /images/dev-workspace.jpg
category: AI Engineering
show_tile: true
track: [ai, backend]
featured: true
featuredOrder: 2
visibility: public
caseStudy: true
tech_stack: ["TypeScript", "Bun", "Claude Code", "Codex", "React"]
github: https://github.com/kooroot/holdco
date: 2026-10-26
---

## Problem

A single person running several coding agents needs more than a chat window. Work has to be isolated, sensitive actions have to wait for approval, and a second model — not the one that did the work — has to judge the result. Those rules cannot themselves depend on an LLM being right.

## Role

I designed and implemented Holdco. Agents run as a company under dual CEO/COO control. Department seniors spawn juniors in isolated git worktrees. An independent Verification department judges work on a different engine or model, and an Improvement department proposes organisation changes.

A deterministic, LLM-free kernel enforces locked paths, action tiers, budgets, interrupts, and a release process. The operator uses a dashboard (10 views, including a live session feed) and a Telegram approval bot for sensitive actions.

## Results

- 360+ tests.
- Runs end-to-end on a Mac.
- The project is public on GitHub. It is not published to npm.

## Links

- [github.com/kooroot/holdco](https://github.com/kooroot/holdco)
