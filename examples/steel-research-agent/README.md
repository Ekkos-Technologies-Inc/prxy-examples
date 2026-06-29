# Steel + PRXY web research agent

Minimal example: one Anthropic SDK call through `api.prxy.monster` with the **steel-browser** pipeline.

## What happens

1. Your message asks the model to read a URL.
2. PRXY injects `steel_scrape` (no tools in your request body).
3. The model calls `steel_scrape`; PRXY hits [Steel's scrape API](https://docs.steel.dev/) and auto-loops.
4. Crushers + `ipc` keep context bounded on follow-up turns.

## Setup

```bash
cp .env.example .env
# Edit ANTHROPIC_API_KEY (your prxy_live_* key)

# On the PRXY gateway (cloud App Runner env or local prxy-monster .env):
#   STEEL_API_KEY=steel_xxx
#   PRXY_PIPE=steel-browser,mcp-optimizer,structured-crusher,code-crusher,ipc,patterns
```

Or pass the pipeline per request only (this example sets `x-prxy-pipe` header).

```bash
npm install
npm start
```

Optional:

```bash
RESEARCH_URL=https://example.com npm start
```

## Mastra

Same env vars — point `@ai-sdk/anthropic` at `ANTHROPIC_BASE_URL=https://api.prxy.monster`. See [docs](https://docs.prxy.monster/integrations/steel).

## Full browser sessions

This example uses **scrape-only** via `steel-browser`. For Playwright sessions, CAPTCHA, or computer-use, add the [Steel SDK](https://docs.steel.dev/overview/sessions-api/quickstart) in your agent and keep LLM calls on PRXY.