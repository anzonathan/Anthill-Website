---
title: MuJoCo and robot models
description: Run sessions on MuJoCo 3D physics, pick a robot model, or upload your own URDF.
category: Guides
order: 4
---

MuJoCo gives rigid-body physics and real robot meshes. Install it with the `mujoco` extra (see [Installation](/docs/installation)).

## Start a MuJoCo session

In the web app, open **New mission** and set **Simulator** to **MuJoCo** (up to 8 robots). Or from the terminal:

```bash
# macOS (the 3D window needs mjpython)
uv run mjpython -m anthill.cli run --web --llm --backend mujoco --embodiment lekiwi --agents 2
# Linux and Windows
uv run anthill run --web --llm --backend mujoco --embodiment lekiwi --agents 2
```

The physics runs inside the server, the web canvas shows the robots top-down, and a native **MuJoCo 3D window** opens on the machine running Anthill. Chat, keyboard driving, missions and replay all work as in 2D, and a MuJoCo mission replays to identical poses.

- Started with plain `python` on macOS, everything works except the window; the app shows the command to get it.
- `--no-mujoco-window` turns the window off (headless servers).
- Closing the window keeps it closed until the next session.

## Robot models

A URDF describes a robot's shape, but not its drive type or speed limits, so models come in three kinds:

| Kind | Examples | Drive, speeds, footprint |
| --- | --- | --- |
| **Profiles** | `lekiwi`, `masterpi` | set by hand for that robot |
| **URDF models** | any `.urdf` or MJCF `.xml` under `assets/`, and uploads | generic omni drive, 0.5 m/s, 1.5 rad/s; footprint measured from the model |
| **Simple shapes** | `point`, `kiwi`, `diff`, `mecanum` | built in; MuJoCo shows a sphere |

The measured footprint includes arms, so it errs on the safe side (LeKiwi: 0.26 m measured, 0.18 m hand-set). MasterPi appears in the list even without its URDF; the 2D view draws its footprint.

## Upload a model

In **New mission → Colony → Add a robot model**, select the `.urdf` (or MJCF `.xml`) **together with all its mesh files** (`.stl`, `.obj`). The server checks the upload before keeping it:

- exactly one model file, allowed file types only, 60 MB at most;
- MuJoCo must load it. A model that fails is rejected with MuJoCo's error, and nothing is stored.

Uploads are saved under `assets/uploads/<name>/` and appear under **Robot model**. Folders in file names are dropped, because MuJoCo looks meshes up by file name.

## Performance

Measured on an Intel i7-7700HQ: 4 LeKiwi robots start in about 3.5 s, and one 50 Hz physics step takes 3–7 ms.
