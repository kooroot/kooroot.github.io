---
title: LoLDosa
description: A live League of Legends esports analytics product covering LCK, LPL, LEC and LCS — real-time match state, ML win-probability, and prediction-market infrastructure on Cloudflare and Supabase.
image: /images/esports-gaming.jpg
category: AI Engineering
show_tile: true
track: [ai, backend]
featured: true
featuredOrder: 6
visibility: named-private
repo_private: true
tech_stack: ["TypeScript", "React", "TanStack", "Supabase", "Cloudflare", "ML"]
date: 2026-01-20
---

## Problem

Professional League of Legends matches move faster than a person can track across several leagues at once. Live gold, objectives, and win probability are useful as a single, current view of the match — not only as a post-game recap.

## Approach

- **Live match state** across LCK, LPL, LEC, and LCS, including objective tracking.
- **ML win-probability** and Player-of-the-Game forecasts from in-game features.
- **Prediction-market infrastructure** on Cloudflare and Supabase, kept as a separate layer from the analytics product. Related Polymarket tools on this site stay on their own project pages.

The source is not public.

## Implementation

### Real-time analytics

Live match tracking with win-probability estimates, Player-of-the-Game forecasting, and objective tracking (Dragon soul, Baron, Void Grub). Built with React 19, Vite, TanStack, and Tailwind CSS.

### Data and inference

Match data is collected across the four major professional leagues. An ML model trained on historical in-game features is exported for low-latency inference from the TypeScript runtime.

### Platform

Cloudflare Pages, Workers, and Queues, with Supabase for data. The product has been in continuous use since early 2026.

## Outcome

- A live analytics surface covering the major professional LoL leagues.
- Named publicly; the source is not public.

## Technologies

TypeScript · React 19 · Vite · TanStack · Supabase · Cloudflare · ML
