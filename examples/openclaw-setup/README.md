# OpenClaw setup with prxy.monster

Copy-paste OpenClaw config for routing every OpenClaw agent through
prxy.monster.

## What this does

- Adds PRXY as a custom OpenAI-compatible OpenClaw provider.
- Sets the default OpenClaw model to `prxy/claude-sonnet-4-6`.
- Keeps your PRXY key in one place with `${PRXY_API_KEY}` substitution.
- Lets PRXY modules handle caching, budgets, pattern memory, guardrails, and
  long-context compression.

## Setup

```bash
git clone https://github.com/Ekkos-Technologies-Inc/prxy-monster-examples.git
cd prxy-monster-examples/examples/openclaw-setup

cp openclaw.json5.example ~/.openclaw/openclaw.json
$EDITOR ~/.openclaw/openclaw.json
```

Set `PRXY_API_KEY` in the copied file, or export it from your shell and remove
the inline value:

```bash
export PRXY_API_KEY=prxy_live_xxxxxxxxxxxxxxxxxxxxxxxx
```

Then verify:

```bash
curl https://api.prxy.monster/health
openclaw doctor
openclaw models list --provider prxy
openclaw models set prxy/claude-sonnet-4-6
```

## Existing OpenClaw config

If you already have channels, skills, hooks, or agents configured, do not
replace your whole `~/.openclaw/openclaw.json`. Merge the `env.PRXY_API_KEY`,
`models.providers.prxy`, and `agents.defaults.model` fields from
`openclaw.json5.example` into your existing file.

## Recommended PRXY pipeline

Set this on your PRXY API key in cloud mode, or in the local PRXY container
environment:

```bash
PRXY_PIPE=mcp-optimizer,semantic-cache,patterns,ipc,guardrails,cost-guard
```

## Local PRXY

If OpenClaw and the PRXY local gateway run on the same machine, change:

```json5
baseUrl: "https://api.prxy.monster/v1"
```

to:

```json5
baseUrl: "http://localhost:3099/v1"
```

## Docs

Full walkthrough:
https://docs.prxy.monster/integrations/openclaw
