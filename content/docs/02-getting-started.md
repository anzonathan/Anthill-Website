---
title: Getting started
description: Install Anthill, start the web app, and move your first robot, in about ten minutes.
category: Introduction
order: 2
---

This page gets the simulator and web app running on your machine. It works on macOS, Linux and Windows; see [Installation](/docs/installation) for per-OS details.

## 1. Install the tools

- [uv](https://docs.astral.sh/uv/) (Python package manager). macOS/Linux: `curl -LsSf https://astral.sh/uv/install.sh | sh`. Windows (PowerShell): `powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"`
- [Node.js 20+](https://nodejs.org), then `npm install -g pnpm`
- Optional, for the LLM chat: [Ollama](https://ollama.com/download)

## 2. Get the code and install

```bash
git clone https://github.com/anzonathan/Ant-Hill.git
cd Ant-Hill
uv sync --dev --extra mujoco                   # Python 3.12 is downloaded if needed
pnpm -C web install && pnpm -C web build       # the web app frontend
```

## 3. Start the web app

```bash
uv run anthill up
```

One command: it builds the web app if needed and opens `http://127.0.0.1:8000`, with four robots driving to random goals on a 12 × 8 m map. The **New mission** dialog opens first: set the arena size, the simulator, or connect real robots there. The app keeps running after the robots arrive; press **Ctrl+C** in the terminal to stop.

## 4. Give a command in plain language

Pull a small tool-calling model and restart with the chat on:

```bash
ollama pull qwen3:1.7b
export LLM_MODEL=qwen3:1.7b       # PowerShell: $env:LLM_MODEL = "qwen3:1.7b"
uv run anthill up                 # chat is on by default
```

We recommend `qwen3:1.7b`: it is the model Anthill was tested with and answers in about 20 s on a laptop CPU.

In the chat panel, type:

```text
send ant_1 to the top right corner
```

The chat shows what happens step by step:

```text
Target: ant_1 → (12, 8)
Working out path…
✓ ant_1 heading to (11.62, 7.62) as cmd_1: 9.4 m path, 38 waypoints (...)
Done: 1 command sent.
```

A corner itself is unreachable for a robot's body, so the simulator picks the nearest reachable point and says so. See [LLM operator](/docs/llm-operator) for what the model can and cannot do.

## 5. Drive a robot yourself

Open **Drive** in the sidebar, pick a robot, switch **Keyboard control** on, and hold **W A S D** (and **Q / E** to turn). See [Keyboard control](/docs/keyboard-control).

## 6. Rewind and save

Open **Timeline**, drag back to an earlier step and press **Run**: the recorded commands replay exactly. **Missions → Save mission** writes the session to `missions/<name>.json`. See [Web app and missions](/docs/web-app).

## Next steps

- Physics instead of 2D: start a **MuJoCo** session from **New mission**, see [MuJoCo and robot models](/docs/mujoco).
- Physical robots: [Real robots](/docs/real-robots).
- Benchmarks: `uv run anthill bench` (planners) and `uv run anthill rl-eval` ([RL benchmark](/docs/rl-benchmark)).
