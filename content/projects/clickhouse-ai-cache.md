---
title: "Open source: a result cache for ClickHouse AI functions"
slug: clickhouse-ai-cache
summary: "A C++ result cache for ClickHouse's AI functions. The pull request is in review."
tags:
  - ClickHouse
  - C++
  - open source
links:
  - label: "Pull request"
    href: "https://github.com/ClickHouse/ClickHouse/pull/124076"
period: "Open source, 2026"
order: 5
status: in-review
---

## The problem

ClickHouse lets you call AI models straight from SQL. If you ran the same call twice, it paid for the same model request twice. I wanted a cache for that.

## What I did

I added a server-wide result cache in C++. It uses SLRU eviction with a time limit (TTL), and the cache key includes the user. Calls with temperature above 0 skip the cache, because those answers are supposed to vary. There's also a `SYSTEM CLEAR AI FUNCTION RESULT CACHE` command with its own access right, plus metrics, memory accounting, tests and docs.

## How it went

The pull request is open and in review with the ClickHouse maintainers. I'll update this page once it's accepted.
