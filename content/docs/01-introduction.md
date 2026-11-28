---
title: Introduction
description: Anthill is an open-source Python framework for robot swarms that a language model coordinates, in simulation and on real robots.
category: Introduction
order: 1
---

Anthill runs a colony of robots ("ants") that you command in plain language. A planner (the **Queen**, which can be an LLM) assigns tasks, each robot runs a **skill** such as A\* navigation, and the same code drives a fast 2D simulator, **MuJoCo** 3D physics, or physical **Hiwonder MasterPi** robots.

Source: [github.com/anzonathan/Ant-Hill](https://github.com/anzonathan/Ant-Hill) · License: Apache-2.0 · Python 3.12

> [!NOTE]
> Anthill is a final-year research project under active development. These pages describe what is in the repository today; the [CLI reference](/docs/cli) and [HTTP API](/docs/http-api) list every command and route.

## What you can do with it

- **Simulate a swarm.** Spawn 1–32 robots on a map in the 2D simulator, or up to 8 in MuJoCo, with random obstacles, a drawn map or a saved environment.
- **Command it in plain language.** The web app's chat sends your message to an LLM (local Ollama or any OpenAI-compatible API), which calls tools such as `move_robot`. Every call is checked before anything moves.
- **Drive it yourself.** Keyboard control in the browser or in the MuJoCo window.
- **Record, rewind and replay.** A session is a mission: jump to any step, branch with a new command, save it, and replay it exactly.
- **Run real robots.** The same web app and chat drive MasterPi robots over Wi-Fi.
- **Compare planners and learned policies.** A\*, RRT\*, ACO, CBS and prioritized planning, plus an RL benchmark with obstacles that move, open and close.

## How the docs are organised

| Section | What you'll find |
| --- | --- |
| [Getting started](/docs/getting-started) | Install, start the web app, give your first command |
| [Installation](/docs/installation) | Requirements and per-OS setup (macOS, Linux, Windows) |
| [Core concepts](/docs/core-concepts) | Queen, colony, ants, skills, backends, embodiments, missions |
| [Web app and missions](/docs/web-app) | Every view of the control app, and how missions record and replay |
| [LLM operator](/docs/llm-operator) | Chat commands, model choice, safety checks, speed on a laptop |
| [Keyboard control](/docs/keyboard-control) | Drive a robot by hand in 2D or MuJoCo |
| [MuJoCo and robot models](/docs/mujoco) | 3D physics, LeKiwi, uploading your own URDF |
| [Real robots](/docs/real-robots) | Deploy to Hiwonder MasterPi robots |
| [RL benchmark](/docs/rl-benchmark) | Test planners, RL policies and VLAs among changing obstacles |
| [CLI](/docs/cli), [HTTP API](/docs/http-api), [Configuration](/docs/configuration) | Reference |
| [Demo mode](/docs/demo-mode) | How this website's demo login and dashboard work |
| [Using the theme](/docs/theming), [Brand assets](/docs/brand-assets) | The Anthill brand and shadcn theme |
| [Contributing code](/docs/contributing-code), [Writing docs](/docs/contributing) | How to contribute |

## Try it

The [website demo](/login) shows the control-plane design with sample data; no install needed. To run the real application, follow [Getting started](/docs/getting-started).
