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

It checks the turn direction, drives 45 cm and spins once, asks what you measured, and saves `calibration.json`, which `anthill run --backend real` loads automatically (`--calibration PATH` to choose another file).

## Drive them

```bash
uv run anthill run --backend real --web --llm --environment arena-4ft --robot <ip-1> --robot <ip-2>
```

- Use one `--robot` per physical robot (default port 9100).
- Robots start with no goals. Robot *i* is assumed to start in the bottom-left corner facing +x: (0.275, 0.275), (0.275, 0.625), … m for a MasterPi on 5 cm cells. The terminal prints each start; put the robots there before starting.
- Then use the chat ("move ant_0 to 1, 0.275") or **Drive**.
- Small floors need a fine grid. `--environment arena-4ft` is a 4 ft × 4 ft floor (1.22 m) on 5 cm cells, where a MasterPi can put its centre anywhere in x, y ∈ [0.15, 1.05] m. Otherwise make `--grid` match the real floor.

## Limits and safety

- The bridge drives forward and turn only, so robots are planned as differential drive at up to 0.3 m/s. Forward motion is cut when the sonar reads under 12 cm.
- Rewind, loading a mission and starting a new session are disabled on hardware, because a replay would drive the robots.
- **Ctrl+C** sends stop commands; the 0.5 s watchdog on each robot is the backstop.
