---
title: CLI
description: Every anthill command and option.
category: Reference
order: 1
---

Run commands with `uv run anthill <command>`. Each has `--help`.

## `anthill up`

One command to start everything: builds the web app when `web/src` is newer than the build, then runs `anthill run --web --llm`. Set the simulator, robots, real-robot addresses and arena size in the **New mission** dialog.

| Option | Default | Meaning |
| --- | --- | --- |
| `--lan` | off | serve on `0.0.0.0` so other devices on the network can open it |
| `--port PORT` | `8000` | web app port |
| `--no-llm` | off | run without the operator chat |
| `--no-browser` | off | do not open a browser |
| `--rebuild` | off | rebuild the web app even if it looks current |
| `--calibration PATH` | `calibration.json` | robot calibration for real robots |

```bash
uv run anthill up
uv run anthill up --lan --no-browser --port 8080
```

## `anthill run`

Runs a swarm scenario: headless by default, or in the web app with `--web`.

| Option | Default | Meaning |
| --- | --- | --- |
| `--backend {sim2d,mujoco,real}` | `sim2d` | 2D kinematics, MuJoCo physics, or physical robots (needs `--web` and `--robot`) |
| `--robot HOST[:PORT]` | | with `--backend real`: a robot's bridge address (port 9100); repeat per robot |
| `--calibration PATH` | `calibration.json` | with `--backend real`: per-robot calibration from `deploy/calibrate.py` |
| `--agents N` | 4 | number of robots |
| `--grid W H` | 12 8 | map size in metres |
| `--resolution R` | 0.25 | grid cell size in metres |
| `--embodiment NAME` | `point` | `point`, `kiwi`, `diff`, `mecanum`, `lekiwi`, `masterpi`, or `urdf:<path under assets>` |
| `--random-obstacles N` | 0 | random obstacles |
| `--obstacle-file PATH` | | a saved map (JSON from the map editor) |
| `--environment ID` | | a saved environment from `environments/` (e.g. `arena-4ft`); overrides `--grid` and `--resolution` |
| `--draw` | | draw the map in the browser first (implies `--web`) |
| `--steps N` | 2000 | step limit for headless runs |
| `--seed N` | 42 | seed for starts, goals and obstacles |
| `--web` | | open the web app; keeps serving until Ctrl+C |
| `--host HOST`, `--port PORT` | 127.0.0.1, 8000 | web server address (`0.0.0.0` exposes it on your network) |
| `--no-browser` | | do not open a browser |
| `--no-mujoco-window` | | with `--backend mujoco --web`: no native 3D window |
| `--realtime` | on with `--web` | throttle to 50 Hz |
| `--llm` | | enable the operator chat (needs `--web`) |
| `--llm-log PATH` | `logs/llm/<time>_<run>.jsonl` | LLM call log |
| `--run-id ID` | random | run ID written to every log record |
| `--mission PATH` | | open a saved mission (implies `--web`) |
| `--mission-dir DIR` | `missions` | where missions are saved and loaded |

```bash
uv run anthill run --agents 4 --grid 12 8 --random-obstacles 6 --seed 42
uv run anthill run --draw --agents 3
uv run anthill run --web --environment arena-4ft --embodiment masterpi
```

## `anthill logs`

Inspect LLM call logs.

```bash
uv run anthill logs summary logs/llm/*.jsonl              # tokens, latency, tool validity, re-prompts
uv run anthill logs summary --json logs/llm/*.jsonl       # the same, as JSON
uv run anthill logs sample logs/llm/*.jsonl -n 50 --out review.md
```

## `anthill bench`

Benchmarks every planner × Queen combination on the seeded scenarios.

```bash
uv run anthill bench --csv results.csv --seed 42
```

## `anthill rl-eval`

Evaluates navigation policies among changing obstacles (needs the `rl` extra). See [RL benchmark](/docs/rl-benchmark).

| Option | Default | Meaning |
| --- | --- | --- |
| `--policies` | `astar,astar-never,rrt_star,straight` | comma-separated; planners take `-change` or `-never` |
| `--levels` | `static,movers,doors,hard` | comma-separated: `static`, `movers`, `doors`, `hard`, `ood` |
| `--episodes N` | 10 | held-out seeds per level |
| `--out DIR` | | write `episodes.csv`, `summary.json`, `summary.md` |
| `--quiet` | | do not print each episode |
