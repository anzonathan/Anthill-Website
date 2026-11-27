---
title: Core concepts
description: The five ideas everything in Anthill is built on.
category: Guides
order: 1
---

Anthill's visual grammar mirrors its architecture: **nodes are agents, lines are decisions, pulses are live events.**

## Agents

An agent is one robot (or simulated robot). Each has a **unit class** that declares its capabilities.

| Unit class | Typical role |
| --- | --- |
| Ground scout | Exploration, light transport |
| Aerial mapper | Mapping, overhead inspection |
| Heavy carrier | Payload transport |
| Relay node | Extends network coverage |

## Colonies

A colony is a set of agents that share state and coordinate. Colonies are **heterogeneous**: mixed unit classes are the norm.

## Missions

A mission declares a goal (coverage, delivery, inspection) and the units allowed to pursue it. The orchestrator assigns tasks; agents negotiate the rest locally.

## Trails

Inspired by ant colony optimisation, agents leave virtual pheromone **trails** on paths that worked. Stronger trails attract more agents; unused trails evaporate.

## Telemetry

Every agent streams position, battery, task state and path confidence. In the UI, **Sensor Lime** marks verified, live signals — and nothing else.
