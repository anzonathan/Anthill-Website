---
title: Real robots
description: Drive Hiwonder MasterPi robots with the same web app, chat and keyboard control.
category: Guides
order: 5
---

The laptop runs everything: web app, Queen, A\* planning and skills. Each robot runs only a small UDP bridge (`deploy/masterpi/masterpi_server.py`). It accepts velocity commands on port 9100, replies with ultrasonic range and battery level, streams its camera (MJPEG) on port 8081, and stops the wheels if commands stop for 0.5 s.

## Set up each robot once

```bash
# Passwordless SSH with a dedicated key
ssh-keygen -t ed25519 -N "" -f ~/.ssh/id_ed25519_masterpi
ssh-copy-id -i ~/.ssh/id_ed25519_masterpi.pub pi@<robot-ip>

# Install the bridge as a boot service on every robot, and check each one (wheels stay still)
deploy/deploy_swarm.sh <robot-ip> [<robot-ip> ...]
deploy/deploy_swarm.sh --check <robot-ip> ...        # health check only
```

> [!WARNING]
> The installer disables Hiwonder's own app (`masterpi.service`). To get it back: `sudo systemctl disable --now anthill-bridge && sudo systemctl enable --now masterpi`.

All robots and the laptop must be on one Wi-Fi network. To move a robot from its own hotspot to your router, set `HW_WIFI_MODE = 2`, `HW_WIFI_STA_SSID` and `HW_WIFI_STA_PASSWORD` in `/boot/hiwonder_wifi_conf.py` on the robot, then reboot. Keep a monitor and keyboard handy in case it does not join.

## Calibrate

Position is estimated from the commanded velocity (dead reckoning), so it drifts over a few metres. Calibrate each robot once, and again after changing its power supply:

```bash
uv run python deploy/calibrate.py <robot-ip>
```

It checks the turn direction, drives 45 cm and spins once, asks what you measured, and saves `calibration.json`. The web app and `anthill run --backend real` load it automatically (`--calibration PATH` to choose another file).

## Connect them from the web app

```bash
uv run anthill up
```

In the **New mission** dialog:

1. **Colony → Simulator → Real robots.** The robot model switches to MasterPi.
2. **Connect robots:** type each robot's bridge address, in ant order (`192.168.1.41`, or `host:port`; the default port is 9100). Robots in `calibration.json` appear as chips; click one to add it.
3. **Test connection.** Each bridge gets a stop command only, so the wheels never move. Each row shows **Answering** with battery voltage and sonar range, or why it did not answer. Robots already driven by the current session are reported from their live link instead.
4. **World:** set the arena to the real floor. Pick **Blank** and enter width, height and grid (for example 1.22 × 1.22 m on a 5 cm grid), or **Saved → arena-4ft**.
5. **Connect and start.** The toast and the **Missions** panel list where to place each robot.

- Robots start with no goals. Robot *i* starts in the bottom-left corner facing +x: (0.275, 0.275), (0.275, 0.625), … m for a MasterPi on 5 cm cells. Put the robots there.
- Then use the chat ("move ant_0 to 1, 0.275") or **Drive**.
- On a 4 ft × 4 ft floor (1.22 m) on 5 cm cells, a MasterPi can put its centre anywhere in x, y ∈ [0.15, 1.05] m.

### From the command line

```bash
uv run anthill run --backend real --web --llm --environment arena-4ft --robot <ip-1> --robot <ip-2>
```

Use one `--robot` per physical robot; the terminal prints each start. Make `--grid` match the real floor.

## Limits and safety

- The bridge drives forward and turn only, so robots are planned as differential drive at up to 0.3 m/s. Forward motion is cut when the sonar reads under 12 cm.
- Rewind and loading a mission are disabled on hardware, and a mission saved with real robots is never replayed, because a replay would drive them. Starting a new mission stops the connected robots first.
- **Ctrl+C** sends stop commands; the 0.5 s watchdog on each robot is the backstop.
