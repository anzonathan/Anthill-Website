---
title: Keyboard control
description: Drive any robot by hand, in the 2D simulator, in MuJoCo, or on a real robot.
category: Guides
order: 3
---

One key layout works everywhere:

| Keys | Action |
| --- | --- |
| **W / ↑**, **S / ↓** | forward, backward |
| **A / D** | sideways left / right (turns robots that cannot strafe) |
| **Q / ←**, **E / →** | turn left, right |
| **Shift** | full speed (default is half) |
| **Space** | stop |

## In the web app

Open **Drive**, pick a **Robot**, and switch **Keyboard control** on. The robot moves while you hold keys; the panel shows the current forward, sideways and turn speed. Keys are ignored while you type in a text field, such as the chat. Driving keeps working when you switch to another view.

- Taking a robot over cancels its current task. A chat `move_robot` or `stop_robot` takes it back.
- If the browser stops reporting keys for **0.5 s** (tab hidden, connection lost), the robot stops.
- The LLM cannot drive robots this way: keyboard driving is a human-only command.

## In the MuJoCo window

Click the 3D window and press the same keys. MuJoCo reports key presses but not releases, so each press changes speed by 25 % and the robot keeps that speed until the next press. **Space** stops; **Tab** or **1–9** picks the robot. Keys pressed here go through the same recorded command as the browser.

Standalone, without the web app:

```bash
uv run mjpython examples/mujoco_teleop.py --robots 2     # macOS
uv run python examples/mujoco_teleop.py --robots 2       # Linux and Windows
```

## Recorded and replayable

Only changes in what you press are recorded (as `drive_robot` commands with their step), so missions stay small and a keyboard-driven run replays exactly. The commands use the same `(forward, left, turn)` values as the [RL benchmark](/docs/rl-benchmark), which makes recorded driving usable as demonstrations for imitation learning.
