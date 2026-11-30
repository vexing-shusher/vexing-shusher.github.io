---
title: "200 Hz multi-camera tracking in C++"
slug: realtime-vision
summary: "A C++ capture pipeline and a CPU tracker that both keep up at 200 Hz."
tags:
  - C++
  - tracking
  - ONNX
period: "MotionX Studio, 2023–2025"
order: 4
status: shipped
---

## The problem

At MotionX we needed to track objects with several cameras and motion sensors (IMUs) at once, 200 times a second. The tracker also had to keep that pace on a regular CPU.

## What I did

I wrote a concurrent C++ pipeline that captures and fuses all the cameras and IMUs at 200 Hz. Then I trained a multi-object tracker in PyTorch, with 1% error, and exported it to ONNX Runtime so it runs at 200 Hz on CPU.

## How it went

Capture and tracking both hold 200 Hz, and the tracker doesn't need a GPU.
