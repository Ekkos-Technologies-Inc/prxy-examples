# claude-code-setup

The setup walkthrough for **Claude Code** routed through **prxy.monster**.

This isn't a runnable Node project — Claude Code is the application. This directory is a `.env.example` + a step-by-step walkthrough.

## What you get

If you've ever:
- Hit Claude Code's rate limit 20 minutes into a real session
- Watched MCP definitions eat 67,000 tokens before you typed a character
- Lost context to auto-compaction and started over

This fixes all three.

## Setup (30 seconds)

### Step 1: Get a prxy.monster API key

Sign up at [prxy.monster](https://prxy.monster). Free tier is 50k tokens/month, no credit card needed.

Copy your key — it looks like `prxy_live_xxxxxxxxxxxxxxxxxxxxxxxx`.

### Step 2: Set the env vars

```bash
export ANTHROPIC_BASE_URL=https://api.prxy.monster
export ANTHROPIC_API_KEY=prxy_live_xxxxxxxxxxxxxxxxxxxxxxxx
```

Add those two lines to your shell config (`~/.zshrc`, `~/.bashrc`, etc.) so they persist.

### Step 3: Restart Claude Code

```bash
# kill any running Claude Code session
# then start a fresh one
claude
```

That's it. Claude Code now routes every request through prxy.monster.

## Verify it's working

```bash
curl https://api.prxy.monster/health
# → {"status":"ok"}
```

Then run a normal Claude Code task. Watch for these wins over the next session:

| Before prxy.monster | After |
|---|---|
| ~67k tokens loading MCP defs | ~8k (irrelevant tools pruned per query) |
| Rate limit at 20 min | Cache hits push it well past the cliff |
| `/clear` wipes context | `patterns` module persists learned fixes across `/clear` |
| Compaction eats your work | `compaction-bridge` + `rehydrator` preserve the working set |

## Recommended pipeline

In your prxy.monster dashboard at [app.prxy.monster/keys](https://app.prxy.monster/keys), set the **Pipeline** for your key to:

```
mcp-optimizer,compaction-bridge,rehydrator,semantic-cache,patterns,ipc
```

(`compaction-bridge` and `rehydrator` ship in v1.1; the rest are live today.)

## Going back

If you want to bypass prxy.monster temporarily, unset the env vars:

```bash
unset ANTHROPIC_BASE_URL
unset ANTHROPIC_API_KEY
# set your real Anthropic key:
export ANTHROPIC_API_KEY=sk-ant-xxx
```

## Full integration guide

[docs.prxy.monster/integrations/claude-code](https://docs.prxy.monster/integrations/claude-code)
