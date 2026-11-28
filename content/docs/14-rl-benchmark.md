---
title: RL benchmark
description: Test motion planners, RL policies and VLAs on navigation while obstacles move, open and close, with one interface and the same held-out episodes.
category: Guides
order: 6
---

`anthill.rl` is a [Gymnasium](https://gymnasium.farama.org) environment plus an evaluation harness. Install it with the `rl` extra:

```bash
uv sync --dev --extra mujoco --extra rl
uv run anthill rl-eval                                    # A*, RRT*, straight-line: 4 levels x 10 seeds
uv run anthill rl-eval --policies astar,rrt_star,aco,straight,random \
    --levels static,movers,doors,hard,ood --episodes 50 --out results/rl/run-01
```

## Levels

| Level | Changing obstacles | Tests |
| --- | --- | --- |
| `static` | none | sanity check |
| `movers` | 3 slow patrols | avoiding moving obstacles |
| `doors` | a wall with 2 doors that open and close, plus patrols | waiting vs. rerouting |
| `hard` | doors, 4 fast patrols, a pop-up on the planned route, an obstacle that vanishes | replanning under surprise |
| `ood` | doors plus random-walk movers, never used in training | generalisation |

Every scenario is fixed by its level and seed. Training uses seeds below 10000; reported results use the held-out seeds from 10000 up, the same for every method.

## The environment

`Anthill/DynamicNav-v0`, one robot, 12 × 8 m map, 10 Hz control:

- **Observation:** 32-ray lidar, a 24 × 24 local occupancy map, the goal in the robot's frame, heading, velocity.
- **Action:** `(forward, left, turn)` in [−1, 1], the same command the keyboard sends.
- **Reward:** progress along the *path* distance to the goal (so walls do not create dead ends), +10 for success, −1 per collision, −0.01 per step.

## Compare any method

Every method implements `act(obs, info) → action`:

| Method | Name |
| --- | --- |
| Planners with replanning when the route is blocked | `astar`, `rrt_star`, `aco` |
| Replan on every change / never | `astar-change`, `astar-never` |
| Sanity baselines | `straight`, `random` |
| Your RL model or VLA | `CallablePolicy(lambda obs: model(obs), name="...")` |

Metrics: success rate (Wilson 95 % interval), **SPL** (success weighted by path length), collisions per episode, time to goal, decision time per step, replans. Results are written as `episodes.csv`, `summary.json` and `summary.md`.

## First results

10 seeds per level, Intel i7-7700HQ:

- Every planner reaches the goal, but all collide **0.2–2.4 times per episode** with moving obstacles: they react to where obstacles are, not where they are going. That is the gap a learned policy can close.
- A\* **without** replanning drops to **50 %** on `hard`, where pop-ups block its route; elsewhere it matches A\* with replanning.
- ACO's worst decisions take about **0.6 s**, against a 0.1 s control step.

The full guide covers the reward design, PPO training with a curriculum, VLA evaluation and every result: [docs/RL_BENCHMARK.md](https://github.com/anzonathan/Ant-Hill/blob/main/docs/RL_BENCHMARK.md).
