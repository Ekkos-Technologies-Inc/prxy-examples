# prxy-monster-examples

Working examples of [prxy.monster](https://prxy.monster) with popular AI frameworks. **Clone, set the PRXY key, run.**

prxy.monster is a composable AI gateway — caching, cost guards, MCP optimization, infinite context, and learned patterns for any LLM call. Every example here shows the actual integration (usually a one-line change) end-to-end.

## What's in here

| Example | What it shows | Stack |
|---|---|---|
| [nextjs-vercel-ai](examples/nextjs-vercel-ai) | A streaming chat UI on Next.js 15 | Next.js 15 + Vercel AI SDK + @ai-sdk/anthropic |
| [langchain-rag](examples/langchain-rag) | RAG pipeline that benefits from semantic-cache hits | LangChain JS + ChatAnthropic + a tiny in-memory store |
| [claude-code-setup](examples/claude-code-setup) | Drop-in `.env` + walkthrough for Claude Code users | Claude Code |
| [openclaw-setup](examples/openclaw-setup) | Copy-paste JSON5 provider config for OpenClaw | OpenClaw |
| [openai-quickstart](examples/openai-quickstart) | Smallest possible Node script using the OpenAI SDK | Node + openai |
| [anthropic-quickstart](examples/anthropic-quickstart) | Smallest possible Node script using the Anthropic SDK | Node + @anthropic-ai/sdk |
| [steel-research-agent](examples/steel-research-agent) | Live-web research via Steel scrape + PRXY crushers | Node + Anthropic SDK + steel-browser pipeline |

## Quick start (app examples)

```bash
git clone https://github.com/Ekkos-Technologies-Inc/prxy-monster-examples.git
cd prxy-monster-examples/examples/<one-of-the-above>
cp .env.example .env
# Edit .env: set PRXY_API_KEY (sign up at https://prxy.monster to get one)
npm install
npm run dev    # or `npm start` — the example's README says which
```

Tool setup examples such as `claude-code-setup` and `openclaw-setup` do not
install packages. Their README files are the full setup.

Every example is **MIT-licensed**, **50-100 lines of code**, and **uses the same `PRXY_API_KEY` env var**. The point is "this works" — not "production-grade reference architecture."

## How prxy.monster integrates

The pattern is the same everywhere:

| Setup | What you change |
|---|---|
| **Anthropic SDK** | `ANTHROPIC_BASE_URL=https://api.prxy.monster` |
| **OpenAI SDK** | `OPENAI_BASE_URL=https://api.prxy.monster/v1` |
| **Vercel AI SDK** | Same env vars as the underlying provider — zero code change |
| **LangChain** | `clientOptions.baseURL` (JS) / `anthropic_api_url` (Python) |
| **LlamaIndex** | `additionalSessionOptions.baseURL` (TS) / `api_base` (Python) |
| **Claude Code, OpenClaw, Aider, Cline, Cursor, Continue.dev** | One env var, one settings field, or one config block |

Full guides for every framework: **[docs.prxy.monster/integrations](https://docs.prxy.monster/integrations)**

## License

MIT — see [LICENSE](LICENSE).

## Issues / PRs

Found something broken or want an example for a framework we don't cover? Open an issue or PR. We'll add anything that has a clean integration story.

## Related

- [prxy.monster docs](https://docs.prxy.monster)
- [Sign up](https://prxy.monster) — free tier 50k tokens/mo
- [Local mode](https://docs.prxy.monster/local-mode/install) — run prxy.monster on your own hardware, MIT-licensed
