# nextjs-vercel-ai

A **Next.js 15** chat UI using the **Vercel AI SDK** (`@ai-sdk/anthropic` + `@ai-sdk/react`), routed through **prxy.monster**.

## What this shows

That a typical Next.js + AI SDK chat app integrates with prxy.monster via **two env vars and zero code change**.

## Run

```bash
cp .env.example .env.local
# Edit .env.local: set ANTHROPIC_API_KEY (sign up at https://prxy.monster)
npm install
npm run dev
# Open http://localhost:3000
```

## Files

```
app/
├── layout.tsx           # Root layout (just sets dark theme)
├── page.tsx             # Client chat UI using useChat()
└── api/chat/route.ts    # Server route — calls streamText({ model: anthropic(...) })
```

The integration is in `route.ts` — but if you read it, you'll notice **there's no integration code**. The AI SDK reads `ANTHROPIC_BASE_URL` and `ANTHROPIC_API_KEY` from the environment automatically.

## What's actually happening

1. User types in the UI → `useChat()` posts to `/api/chat`.
2. The route calls `streamText({ model: anthropic('claude-sonnet-4-6') })`.
3. `@ai-sdk/anthropic` reads `ANTHROPIC_BASE_URL=https://api.prxy.monster` from env and routes there.
4. prxy.monster runs the request through its pipeline (cache, MCP optimization, patterns) and streams back.
5. The UI renders the stream chunk-by-chunk.

Cache hits stream back as synthetic SSE — indistinguishable to the UI.

## Removing prxy.monster

Unset `ANTHROPIC_BASE_URL` (or remove it from `.env.local`). The AI SDK falls back to Anthropic's API directly.

## Full integration guide

[docs.prxy.monster/integrations/vercel-ai-sdk](https://docs.prxy.monster/integrations/vercel-ai-sdk)
