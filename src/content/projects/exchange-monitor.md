---
title: Exchange-monitor
description: A Rust trade-surveillance service that streams public trades from 13 exchanges, flags large aggressive buys and sells, and surfaces reconnect gaps — monitoring only, no order execution.
image: /images/trading-chart.jpg
category: Blockchain Development
show_tile: true
track: [backend]
featured: true
featuredOrder: 5
visibility: named-private
repo_private: true
caseStudy: false
tech_stack: ["Rust", "Tokio", "Axum", "React", "TanStack", "SSE", "SQLite"]
date: 2026-09-15
---

## Problem

Large aggressive trades and short reconnect gaps are easy to miss when the public feed is spread across many exchanges, each with its own connection limits and market lists.

## Approach

A Rust collector refreshes official market lists and streams public trades from 13 exchanges: Upbit, Bithumb, Binance, Coinbase, Kraken, OKX, Gate, Bybit, Hyperliquid, Lighter, Aster, MEXC, and HTX. It flags large aggressive buys and sells, shows reconnect gaps instead of hiding them, and also collects listing notices, per-network deposit and withdrawal status, and funding rates for 11 derivatives venues.

A React and TanStack dashboard is updated over SSE, with SQLite history. API keys are read-only. This is monitoring only — there is no order execution.

## Outcome

- 306 commits.
- 19 Rust integration-test suites, with clippy `-D warnings` as a gate.
- Named publicly; the source is not public.

## Technologies

Rust (Tokio, Axum) · React 19 · TanStack · TypeScript · SSE · SQLite
