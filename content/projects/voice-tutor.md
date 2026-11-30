---
title: "A voice tutor for language practice"
slug: voice-tutor
summary: "A voice app for practicing a language by talking to an AI. I built the backend, the speech recognition and the web client."
tags:
  - FastAPI
  - WebSockets
  - React
period: "Studio Neiro, 2025–present"
order: 2
status: shipped
---

## The problem

The app, on iOS, let people practice a foreign language by talking out loud with an AI partner. You speak, it understands you, and it answers in a way that keeps the conversation going.

## What I did

I built the backend, the speech recognition and the web client. The backend is FastAPI with WebSockets, so your speech streams to the server and gets transcribed while you talk. The transcript goes to an LLM that keeps the conversation going. The web client is React and TypeScript (Vite, Tailwind), and the backend ships with Docker Compose behind nginx.

## How it went

This is the project where I worked across the most layers, from the audio stream to the UI. It's also the reason my CV has a full-stack version.
