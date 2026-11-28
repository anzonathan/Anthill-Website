---
title: Core concepts
description: The pieces Anthill is built from, and how a command becomes robot motion.
category: Introduction
order: 4
---

Anthill separates **deciding** (what each robot should do), **planning** (how to get there) and **running** (simulator or hardware) behind small interfaces, so the same colony runs on any backend.

```text
   You (chat, keyboard, missions)       Queen (MockQueen / LLMQueen)
                  \                     /      slow loop, ~2 Hz: assigns tasks
                   v                   v
               Colony / session: task claims, metrics, recording
                   |                          |
          Planner (A*, RRT*, ...)        Skill per ant      fast loop, 50 Hz
                   |                          |
                   +------> Backend <---------+
                   sim2d · mujoco · real (MasterPi)
```

## Ants and embodiments

An **ant** is one robot. Its **embodiment** describes its body: drive type (`kiwi`, `mecanum`, `diff`, `holonomic`), footprint radius, speed and acceleration limits, and joint names for an arm. Built-in embodiments: `point`, `kiwi`, `diff`, `mecanum`, `lekiwi` (kiwi base with an SO-100 arm) and `masterpi` (mecanum base with an arm). Any URDF can be added as a robot model; see [MuJoCo and robot models](/docs/mujoco).

## Tasks and the Queen

A **task** is a goal ("reach (8, 6)"). The **Queen** assigns tasks to idle ants, at a slow rate. `MockQueen` uses a heuristic (nearest free ant); `LLMQueen` asks a language model through a tool schema, validates every call, and falls back to the heuristic on bad output. Claims are atomic, so two ants never take the same task.

## Skills

A **skill** turns a goal into velocity commands at 50 Hz. `NavigateSkill` follows a planned path with pure pursuit; `PickPlaceSkill` handles manipulation; `VLASkill` wraps a learned vision-language-action policy. Skills report when they are done and whether they succeeded.

## Planners

All planners share one signature, `plan(world, starts, goals, footprint)`, and return a path per robot:

| Planner | Kind |
| --- | --- |
| `astar` | 8-connected grid A\* with footprint inflation |
| `rrt_star` | sampling-based, continuous paths |
| `aco` | ant colony optimisation (pheromones) |
| `prioritized` | multi-robot, space-time A\* in priority order |
| `cbs` | multi-robot conflict-based search |

## Backends

A **backend** steps the world and reports state and sensor readings (lidar-like ranges):

| Backend | Use |
| --- | --- |
| `sim2d` | fast vectorised 2D kinematics; the default |
| `mujoco` | 3D rigid-body physics, URDF/MJCF robot models, 3D window |
| `real` | physical Hiwonder MasterPi robots over a UDP bridge |

## Worlds and environments

A **world** is a bounded map of circle and rectangle obstacles on a grid (default 0.25 m cells). An **environment** is a saved world in `environments/`, such as `arena-4ft`, a 4 ft × 4 ft floor on 5 cm cells.

## Sessions and missions

In the web app, the running simulation is a **session**. Everything that changes it (chat commands, keyboard driving) is recorded with its step, so the session is also a **mission**: you can rewind, replay, branch and save it. Replays are exact, because the simulation is deterministic for a given setup and seed.

## Where to read more

The architecture document in the repository has the full design: [docs/ANTHILL_ARCHITECTURE.md](https://github.com/anzonathan/Ant-Hill/blob/main/docs/ANTHILL_ARCHITECTURE.md).
