---
title: Installation
description: Requirements and setup for the Anthill framework on macOS, Linux and Windows, and for running this website locally.
category: Introduction
order: 3
---

## Requirements

| Requirement | Version | Notes |
| --- | --- | --- |
| OS | macOS (Intel or Apple Silicon), Linux (x86-64, ARM64), Windows (x86-64) | |
| Python | **3.12** | pinned in `.python-version`; `uv` downloads it. Do not use 3.13+: MuJoCo 3.1.x has no prebuilt packages for it |
| [uv](https://docs.astral.sh/uv/) | latest | installs Python and all packages |
| Node.js and pnpm | Node 20+, pnpm 10 | only to build the web app |
| [Ollama](https://ollama.com/download) | any | optional: local LLM for the chat |
| GPU | not needed | everything runs on a CPU; a GPU only helps RL training |

## Install the tools

| Tool | macOS / Linux | Windows (PowerShell) |
| --- | --- | --- |
| uv | `curl -LsSf https://astral.sh/uv/install.sh \| sh` | `powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 \| iex"` |
| pnpm | `npm install -g pnpm` (after installing Node) | same |

## Install Anthill

```bash
git clone https://github.com/anzonathan/Ant-Hill.git
cd Ant-Hill
uv sync --dev                                   # core: 2D simulator, web server, LLM chat
uv sync --dev --extra mujoco                    # + MuJoCo 3D physics
uv sync --dev --extra mujoco --extra rl         # + RL benchmark (gymnasium)
pnpm -C web install && pnpm -C web build        # web app frontend
```

> [!WARNING]
> Each `uv sync` installs exactly the extras you list. `uv sync --extra rl` on its own removes MuJoCo, so repeat every extra you want.

Check the install:

```bash
uv run pytest
uv run anthill run --web
```

## The MuJoCo window on each OS

On macOS, MuJoCo's viewer only opens under `mjpython`. On Linux and Windows, plain Python opens it.

| | macOS | Linux and Windows |
| --- | --- | --- |
| Web app with the 3D window | `uv run mjpython -m anthill.cli run --web --llm` | `uv run anthill run --web --llm` |
| LeKiwi demo | `uv run mjpython examples/mujoco_lekiwi_demo.py` | `uv run python examples/mujoco_lekiwi_demo.py` |
| Keyboard demo | `uv run mjpython examples/mujoco_teleop.py` | `uv run python examples/mujoco_teleop.py` |

Without the window, MuJoCo sessions still run and show on the web canvas.

## Platform notes

- **macOS:** if `mjpython` fails with `Library not loaded: @rpath/libpython3.12.dylib`, run once:
  `ln -sf "$(uv run python -c 'import sysconfig; print(sysconfig.get_config_var("LIBDIR"))')/libpython3.12.dylib" .venv/`
- **Linux:** the MuJoCo window needs a desktop session and OpenGL. On Ubuntu or Debian, if it fails to open: `sudo apt install libgl1 libglx-mesa0`. On a headless server, use `--no-mujoco-window`; physics, tests and benchmarks need no display.
- **Windows:** use PowerShell or Windows Terminal. Put multi-line commands on one line (or end lines with a backtick instead of `\`). Set variables with `$env:LLM_MODEL = "qwen3:1.7b"`.
- **PyTorch** (only for RL training): current builds for Linux, Windows and Apple Silicon; Intel Macs stop at 2.2.x.
- **Moved or renamed the folder?** The virtual environment keeps the old path: run `deactivate`, then `uv sync --dev --extra mujoco --reinstall`.

## Run this website locally

The website, brand guide, docs and demo are one **Next.js (App Router) + shadcn/ui** app ([github.com/anzonathan/Anthill-Website](https://github.com/anzonathan/Anthill-Website)). Use **pnpm**.

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

| Route | Page |
| --- | --- |
| `/` | Landing page |
| `/login` | Demo login (shadcn `login-04`) |
| `/demo` | Demo dashboard (shadcn `dashboard-01`) |
| `/docs` | These docs |
| `/brand` | Brand system |

```bash
pnpm build      # landing, brand and every docs page are prerendered
pnpm start
```

> [!NOTE]
> Deploys to Vercel with zero config. Set `NEXT_PUBLIC_SITE_URL` so social cards resolve to absolute URLs.
