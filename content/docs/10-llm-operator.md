---
title: LLM operator
description: Command the robots in plain language through an LLM, and the checks that keep a small model from moving the wrong robot.
category: Guides
order: 2
---

Start the app with `--llm` and use the **Operator chat**:

```bash
ollama pull qwen3:1.7b            # recommended: small, fast, supports tool calling
export LLM_MODEL=qwen3:1.7b       # PowerShell: $env:LLM_MODEL = "qwen3:1.7b"
uv run anthill run --web --llm
```

**Use `qwen3:1.7b`.** It is the model Anthill was developed and tested with: about 20 s per command on a laptop CPU with thinking off (the default), against 2–5 min for `ibm/granite4:3b`. Anthill still falls back to `ibm/granite4:3b` when `LLM_MODEL` is unset, so set it (or pick `qwen3:1.7b` in the chat header).

## How a message becomes motion

1. If your message names a robot that does not exist ("ant 7"), the app answers straight away, **without calling the LLM**: `No such robot: ant_7. Robots in this world: ant_0, ant_1, …`
2. Otherwise the message goes to the model with a compact snapshot of the world (size, centre, named corners, obstacles, robot positions, active goals) and two tools: `move_robot(robot, x, y)` and `stop_robot(robot | "all")`.
3. Each tool call is checked: arguments, robot name, then the simulator checks the target and plans an A\* path around obstacles and other robots.
4. When every call succeeds, the turn ends there. The progress lines are written by the app from the simulator's results, not by the model, which saves a full LLM round:

```text
Target: ant_0 → (2, 3)
Working out path…
✓ ant_0 heading to (2.00, 3.00) as cmd_1: 4.2 m path, 14 waypoints
Done: 1 command sent.
```

5. When a call fails, the reason goes back to the model for one more try.

## Checks that do not depend on the model

Small local models (1–3B parameters) often get names and coordinates wrong, so these checks are in code:

| Situation | What happens |
| --- | --- |
| Message names a missing robot | Answered at once; no LLM call |
| Tool call names a missing robot | Not run and **not retried**, so the model cannot quietly pick another robot |
| Target in a wall, an obstacle, a corner, or just outside the map (within 1 m of a reachable spot) | Moved to the nearest reachable spot; the reply says so |
| Target far off (typo, wrong units) | Rejected with the nearest free point; the model retries once |
| Two robots sent to the same spot | The second is moved to the nearest free spot nearby, so they do not jam |
| Model writes a move as text instead of calling a tool | Warning: "The model described a robot action but did not call a tool, so nothing moved." |

## Choosing a model

The chat header and **New mission → Operator** list every model your provider offers (every pulled model, for Ollama). Switching takes effect from the next message. The model must support **tool calling** to move robots; `ibm/granite4:3b` and `qwen3` do, `gemma3:1b` does not (it can only answer questions).

Any OpenAI-compatible API works: set `LLM_BASE_URL`, `LLM_MODEL` and `LLM_API_KEY` (see [Configuration](/docs/configuration)).

## Speed on a laptop

On a CPU-only laptop, reading the prompt dominates the wait. Measured on an Intel i7-7700HQ:

| Setup | One command |
| --- | --- |
| `granite4:3b`, three LLM rounds, busy CPU | 2–5 min per round |
| `qwen3:1.7b`, thinking on | 86–120 s |
| `qwen3:1.7b`, thinking off (default), one round | **about 20 s** |

To go faster: close CPU-heavy programs, keep the model loaded, avoid sending a second message while one runs, or use a hosted provider (about 1 s). `LLM_REASONING_EFFORT=none` (default) turns off the "thinking" of Qwen3-style models.

## Call log

Every LLM call is logged as JSONL in `logs/llm/`: prompt, full response and reasoning, tool calls, tokens, latency, and each tool result.

```bash
uv run anthill logs summary logs/llm/*.jsonl                       # tokens, latency, validity, re-prompts
uv run anthill logs sample logs/llm/*.jsonl -n 50 --out review.md  # sheet for manual review
```
