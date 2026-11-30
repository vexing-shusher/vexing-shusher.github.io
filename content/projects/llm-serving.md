---
title: "Serving a 12B dialogue LLM on one GPU"
slug: llm-serving
summary: "How I got a 12B dialogue model onto a single GPU, plus routing across 5 LLM providers."
tags:
  - vLLM
  - quantization
  - routing
period: "Studio Neiro, 2025–present"
order: 1
status: shipped
---

## The problem

The app needed a dialogue model we could host ourselves on one GPU. Different languages and costs also made different LLM providers a better fit for different requests. And conversations needed memory, so they didn't start from zero every time.

## What I did

I quantized a self-hosted 12B dialogue model to AWQ 4-bit and INT8, so it fits on a single GPU, and served it with vLLM. Then I set up routing across 5 LLM providers that picks one per request based on language and cost. I also added conversation memory and proactive messages, so the bot can start a conversation and not only reply.

## How it went

All of it runs in production at Studio Neiro, for real users of the app.
