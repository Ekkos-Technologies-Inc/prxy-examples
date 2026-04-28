# langchain-rag

A tiny **LangChain JS** RAG pipeline routed through **prxy.monster**, demonstrating the semantic-cache benefit on near-duplicate queries.

## What this shows

1. The LangChain integration is **one constructor arg** (`clientOptions.baseURL`).
2. Repeat-ish RAG queries hit `semantic-cache` even when wording differs slightly — round 2 returns much faster.

## Run

```bash
cp .env.example .env
# Edit .env: set PRXY_API_KEY (sign up at https://prxy.monster)
npm install
npm start
```

## Expected output

```
→ LangChain RAG via prxy.monster

Asking the same question twice with slight variation —
the semantic-cache module should make round 2 much faster.

? How much does prxy.monster cost?
  retrieved: pricing, byok
  answer (1840ms): Free tier 50k tokens/month, Pro $20/month, Team $99/month.

? What is the pricing for prxy.monster?
  retrieved: pricing, byok
  answer (140ms): Free tier 50k tokens/month, Pro $20/month, Team $99/month.

✓ Done. Check prxy.monster dashboard for cache hit stats.
```

(Round 2 latency drops dramatically — that's the cache hit. If your account doesn't have semantic-cache enabled in the pipeline, both rounds will be similar speed.)

## What's actually happening

1. Both questions ask about pricing using slightly different words.
2. Round 1 misses cache, hits Claude, gets stored in `semantic-cache` keyed by embedding.
3. Round 2's embedding is similar enough (cosine > 0.85) that prxy.monster returns the cached answer immediately.

The chain code doesn't change between rounds. The intelligence is in the gateway.

## Full integration guide

[docs.prxy.monster/integrations/langchain-js](https://docs.prxy.monster/integrations/langchain-js)
