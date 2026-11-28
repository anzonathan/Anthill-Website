---
title: Web app and missions
description: The Anthill control app, view by view, and how sessions are recorded, rewound, replayed and saved as missions.
category: Guides
order: 1
---

`uv run anthill up` starts the control app at `http://127.0.0.1:8000`: a FastAPI server that runs the simulation and serves a React frontend. It builds the frontend first when its sources have changed, and turns the operator chat on. All visualisation, map editing and robot setup happen in the browser.

```bash
uv run anthill up                                          # one command: build if needed, chat on
uv run anthill up --lan --no-browser                       # reachable from phones and other laptops
uv run anthill run --web                                   # 4 robots on a 12 x 8 m map
uv run anthill run --web --llm                             # + operator chat
uv run anthill run --web --host 0.0.0.0 --no-browser       # reachable from your network
uv run anthill run --mission missions/my-mission.json      # open a saved mission
```

The app keeps running after the robots finish; press **Ctrl+C** in the terminal to stop.

## Views

The sidebar switches between views. The live map, with robots, obstacles, goals and planned paths, is always on screen.

| View | What it is for |
| --- | --- |
| **Overview** | The colony at a glance: robots, tasks complete, simulation time |
| **Timeline** | Playback, checkpoints and recorded commands |
| **Missions** | Save, open and start sessions |
| **Replay** | Recorded frames and per-task replays |
| **Drive** | Keyboard control of one robot ([Keyboard control](/docs/keyboard-control)) |
| **Map editor** | Draw obstacles, then start the run |

**Operator chat** opens on the side (shortcut `]`); see [LLM operator](/docs/llm-operator).

## Starting a session: New mission

**New mission** sets up a fresh session in these groups:

| Group | Fields |
| --- | --- |
| **Mission** | Name |
| **Colony** | Robots (count), Seed, **Simulator** (**2D**, **MuJoCo** or **Real robots**), **Robot model**, **Add a robot model** (upload a URDF) |
| **Connect robots** | Real robots only: one bridge address per robot, in ant order; chips for robots in `calibration.json`; **Test connection** ([Real robots](/docs/real-robots)) |
| **World** | Map: keep the current one, start **Blank**, **Draw** a new one, or pick a **Saved** environment; **arena size** (width and height in metres, grid in centimetres); Random obstacles (placed with the seed); **Save the current map** as a new environment |
| **Operator** | LLM: the model the chat uses |

The current session is replaced; if it has unsaved changes you are asked first. You can also open a saved mission from the same dialog.

### Arena size

**Width**, **Height** and **Grid** set the arena for **Blank** and **Draw** maps; the origin is the bottom-left corner. **Keep** and **Saved** use their own size, shown greyed out. Limits: 0.5 to 100 m per side, a 2 to 100 cm grid, and at most 250,000 grid cells (the dialog shows the count and asks for a coarser grid above that). Small real floors need a fine grid: a 1.22 × 1.22 m floor on a 5 cm grid leaves room to plan, the default 25 cm grid does not.

## Drawing a map

`--draw` (or **Draw** in New mission) opens the map editor. Pick **Wall** (drag a rectangle), **Obstacle** (click to place a circle of the chosen radius) or **Erase** (click an obstacle). **Undo** (Ctrl/Cmd+Z) and **Clear** edit in bulk. **Save map** downloads JSON you can reuse with `--obstacle-file` or drop into `environments/`; **Load map…** opens one. **Start run** sends the map to the simulator.

## Missions: record, rewind, branch, save

Everything that changes a session is recorded with its simulation step: chat commands and keyboard driving. That makes the session a **mission**:

- **Timeline.** Go to the start, the end of the recording, or the previous / next checkpoint, or drag to any step. Jumping pauses there; **Run** replays from that point, re-applying recorded commands at the steps they were first given. Simulation speed goes from 0.25× to 8×.
- **Checkpoints.** **Mark** saves the current step under a name; checkpoints show on the timeline.
- **Recorded commands.** Every command that changed the simulation, with its step. Click one to go to that moment.
- **Branching.** A new command given behind the end of the recording continues from there; later commands and checkpoints are dropped (the app says how many).
- **Save and open.** **Save mission** writes `missions/<name>.json` (change the folder with `--mission-dir`). Saved missions are listed under **Saved missions**; **Download** gives you the file, and **Open file…** loads one from anywhere.

A mission file stores no frames: just the setup (map, robots, model, seed, simulator), the commands with their steps, and the checkpoints. The simulation is deterministic, so replaying the commands reproduces the run exactly. To jump, the server re-simulates from the nearest keyframe, a copy it keeps every 250 steps, so a jump takes well under a second. MuJoCo missions replay exactly as well.

## Task replay

**Replay** lists every task: the initial goals (`task_N`) and chat commands (`cmd_N`), with their current state. Pick one to replay only that robot during that task: the path it drove (solid), its planned path (dashed) and the goal. Step through the 10 Hz samples, change speed, and jump between **state changes** (in progress → completed, failed or cancelled), each with its time, step and reason.

## On real robots

With `--backend real`, rewinding, loading a mission and starting a new session are disabled: a replay would drive the physical robots. See [Real robots](/docs/real-robots).
