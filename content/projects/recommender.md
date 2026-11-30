---
title: "Rebuilding a character recommender"
slug: recommender
summary: "Revenue-aware recommendations with image and bio embeddings, shadow-tested and then A/B tested on 11K users."
tags:
  - recommendations
  - embeddings
  - experimentation
period: "Studio Neiro, 2025–present"
order: 3
status: shipped
---

## The problem

I rebuilt the character recommender at Studio Neiro. I wanted it to rank characters by what actually brings in revenue, and to use what each character looks like and its bio.

## What I did

I built revenue-aware labels for a LightFM model, added embeddings from character images and bios, and set up retraining on a schedule so the model doesn't go stale. Before any user saw it, I ran it in shadow mode next to the old one. After that I A/B tested it on 11K users.

## How it went

Shadow first, then a proper A/B test on 11K users. It's the slow, safe way to swap a recommender in a live app, and I'd do it the same way again.
