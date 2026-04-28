# anthropic-quickstart

The smallest possible example of the **Anthropic SDK** talking to **prxy.monster**.

## What this shows

That you can drop prxy.monster in front of any existing Anthropic SDK code with a single env var change. Zero code change to `messages.create` calls.

## Run

```bash
cp .env.example .env
# Edit .env: set PRXY_API_KEY (sign up at https://prxy.monster)
npm install
npm start
```

## Expected output

```
→ Asking prxy.monster (model: claude-sonnet-4-6)...

Composable middleware is a chain of small, swappable functions that each transform a request or response, letting you mix and match behaviors without changing the underlying app.

✓ Routed through prxy.monster.
```

## What's actually happening

1. Your script asks prxy.monster for a Claude Sonnet completion.
2. prxy.monster runs the request through its default pipeline (`mcp-optimizer`, `semantic-cache`, `patterns`).
3. On a cache miss, it forwards to Anthropic.
4. Returns the response in native Anthropic message format.

Run it twice. The second run should hit cache.

## Full integration guide

[docs.prxy.monster/integrations/anthropic-sdk](https://docs.prxy.monster/integrations/anthropic-sdk)
