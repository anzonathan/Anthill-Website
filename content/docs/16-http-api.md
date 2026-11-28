---
title: HTTP API
description: The routes the web app's server exposes, for scripting the simulator.
category: Reference
order: 2
---

The server started by `anthill run --web` serves the app and a JSON API on the same port (default `http://127.0.0.1:8000`). Interactive documentation is at **`/api/docs`**.

## State

| Route | Purpose |
| --- | --- |
| `GET /api/health` | liveness check |
| `GET /api/state` | current frame: map, robots, tasks, paths, session |
| `WS /api/ws` | live state, pushed every frame |
| `GET /api/tasks`, `GET /api/tasks/{id}` | task list with state changes; one task's recorded trajectory |

## Commands

| Route | Purpose |
| --- | --- |
| `POST /api/chat/stream` | operator chat as server-sent events: reasoning, text, tool progress |
| `POST /api/chat` | the same, as one JSON reply |
| `POST /api/teleop` | keyboard driving: `{"robot": "ant_0", "keys": ["w", "shift"]}` |
| `POST /api/world` | submit a drawn map (map editor) |
| `POST /api/session/{action}` | mission controls; `action` is one of `pause`, `resume`, `speed`, `goto`, `checkpoint`, `delete_checkpoint`, `rename`, `save`, `load`, `new_session`, `save_environment`, `cancel_edit` |

## Missions, maps and models

| Route | Purpose |
| --- | --- |
| `GET /api/missions`, `GET /api/missions/{file}` | saved missions; download one |
| `GET /api/environments` | saved environments |
| `GET /api/robot-models`, `POST /api/robot-models` | list robot models; upload one (files as base64) |

## LLM

| Route | Purpose |
| --- | --- |
| `GET /api/llm-status` | whether the chat is on and its provider is reachable |
| `GET /api/llm-models` | models the provider offers, and the current one |
| `POST /api/llm-model` | switch the chat's model: `{"model": "qwen3:1.7b"}` |

Example:

```bash
curl -s http://127.0.0.1:8000/api/state | python -m json.tool | head
curl -s -X POST http://127.0.0.1:8000/api/chat \
  -H 'Content-Type: application/json' -d '{"message": "send ant_0 to 3, 2"}'
```
