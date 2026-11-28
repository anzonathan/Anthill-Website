---
title: Contributing code
description: Set up a development copy of Anthill and send a change.
category: Contributing
order: 1
---

Source and issues: [github.com/anzonathan/Ant-Hill](https://github.com/anzonathan/Ant-Hill). Report bugs and propose features in [Issues](https://github.com/anzonathan/Ant-Hill/issues); send changes as a pull request against `main`.

## Set up

The steps are the same as [Installation](/docs/installation):

```bash
git clone https://github.com/anzonathan/Ant-Hill.git
cd Ant-Hill
uv sync --dev --extra mujoco --extra rl
pnpm -C web install && pnpm -C web build
```

To work from a fork, clone your fork instead and add the original: `git remote add upstream https://github.com/anzonathan/Ant-Hill.git`.

## Before a pull request

```bash
uv run ruff check .
uv run mypy anthill
uv run pytest
pnpm -C web lint && pnpm -C web build
```

## Guidelines

1. **Backend parity.** Keep the Queen, skills, trails and planners independent of the backend (`sim2d`, `mujoco`, `real`).
2. **Reproducibility.** No global random state: accept a `seed` or a `numpy.random.Generator`.
3. **Types and docstrings** on every public function and class.
4. **Offline tests.** Every core feature must be testable in `sim2d` without API keys or a GPU.

The repository's [CONTRIBUTING.md](https://github.com/anzonathan/Ant-Hill/blob/main/CONTRIBUTING.md) is the source for these rules.
