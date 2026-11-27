---
title: Getting started
description: Spin up a simulated colony, dispatch a mission and watch it converge — no hardware required.
category: Introduction
order: 2
---

## 1. Install

```bash
pip install anthill
anthill --version
```

> [!TIP]
> Use a virtual environment (`python -m venv .venv`) so the simulator's dependencies stay isolated.

## 2. Create a colony

```bash
anthill init my-colony --template warehouse
cd my-colony
```

This creates:

```text
my-colony/
├── colony.yaml      # agents and their capabilities
├── worlds/          # maps and obstacles
└── missions/        # task definitions
```

## 3. Start the simulator

```bash
anthill sim up --agents 32
```

You should see `✓ colony online · 32/32 agents`.

## 4. Run a mission

```yaml
# missions/sweep.yaml
name: aisle-sweep
goal: coverage
target: 0.92
units:
  - class: ground-scout
    count: 24
  - class: aerial-mapper
    count: 8
```

```bash
anthill mission run missions/sweep.yaml
```

## 5. Observe

```bash
anthill observe --open
```

The control plane opens in your browser. It uses the same layout as the [demo dashboard](/login).

## Next steps

- Learn the [core concepts](/docs/core-concepts).
- Build a UI with the [Anthill theme](/docs/theming).
