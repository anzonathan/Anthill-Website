---
title: Configuration
description: Environment variables for the LLM chat, and where Anthill keeps its files.
category: Reference
order: 3
---

## LLM settings

Anthill reads these from the **environment**; it does not load a `.env` file. Set them in your shell before `anthill run` (Windows PowerShell: `$env:LLM_MODEL = "qwen3:1.7b"`).

| Variable | Default | Meaning |
| --- | --- | --- |
| `LLM_PROVIDER` | `ollama` | `ollama`, or anything else for an OpenAI-compatible API |
| `LLM_MODEL` | `ibm/granite4:3b` (Ollama), `gpt-4o-mini` (others) | model name; must support tool calling to move robots. **Recommended: `qwen3:1.7b`**, the model Anthill was tested with |
| `LLM_BASE_URL` | `http://localhost:11434/v1` for Ollama | API endpoint (`/v1` is added for Ollama) |
| `OLLAMA_BASE_URL` | | older name for the Ollama address, used when `LLM_BASE_URL` is unset |
| `LLM_API_KEY` | `ollama` for Ollama | API key |
| `OPENAI_API_KEY` | | used when `LLM_API_KEY` is unset and the provider is not Ollama |
| `LLM_REASONING_EFFORT` | `none` | `none` turns off "thinking" on Qwen3-style models (much faster on a CPU); `low`, `medium`, `high`, or `default` to leave it to the model |

Example, a hosted provider:

```bash
export LLM_PROVIDER=openai
export LLM_BASE_URL=https://api.groq.com/openai/v1
export LLM_MODEL=llama-3.1-8b-instant
export LLM_API_KEY=...
uv run anthill run --web --llm
```

The model can also be switched while the app runs, from the chat header or **New mission → Operator**; that choice lasts until the server restarts.

## Files and folders

| Path | Contents |
| --- | --- |
| `missions/` | saved missions (`--mission-dir` to change) |
| `environments/` | saved maps, e.g. `arena-4ft.json` |
| `assets/` | robot models; uploads go to `assets/uploads/<name>/` |
| `logs/llm/` | LLM call logs (JSONL) |
| `calibration.json` | per-robot calibration for `--backend real` |
| `results/` | benchmark output you choose to write there |
