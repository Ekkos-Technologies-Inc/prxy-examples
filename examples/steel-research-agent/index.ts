/**
 * Steel + PRXY web research agent.
 *
 * - LLM calls go to api.prxy.monster (Anthropic-compatible).
 * - PRXY steel-browser module injects steel_scrape and fulfills it server-side.
 * - Crushers + ipc shrink scrape results before they accumulate in context.
 *
 * Prerequisites:
 *   1. PRXY API key with provider BYOK configured
 *   2. STEEL_API_KEY on the gateway (cloud env or local prxy-monster .env)
 *   3. PRXY_PIPE includes steel-browser (or pass x-prxy-pipe on each request)
 *
 * @see https://docs.prxy.monster/integrations/steel
 */

import Anthropic from '@anthropic-ai/sdk';

const apiKey = process.env.ANTHROPIC_API_KEY ?? process.env.PRXY_API_KEY;
if (!apiKey) {
  console.error('Set ANTHROPIC_API_KEY or PRXY_API_KEY in .env');
  process.exit(1);
}

const PIPELINE =
  process.env.PRXY_PIPE ??
  'steel-browser,mcp-optimizer,structured-crusher,code-crusher,ipc,patterns';

const TARGET_URL = process.env.RESEARCH_URL ?? 'https://docs.steel.dev/';

const client = new Anthropic({
  apiKey,
  baseURL: process.env.ANTHROPIC_BASE_URL ?? 'https://api.prxy.monster',
  defaultHeaders: {
    'x-prxy-pipe': PIPELINE,
  },
});

async function main() {
  console.log('Pipeline:', PIPELINE);
  console.log('Target:  ', TARGET_URL);
  console.log('→ Asking PRXY (steel-browser will inject steel_scrape)...\n');

  const msg = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: [
          `Read ${TARGET_URL} and answer in 3 bullet points:`,
          'What does Steel do?',
          'What does PRXY do?',
          'Why use them together?',
        ].join(' '),
      },
    ],
  });

  for (const block of msg.content) {
    if (block.type === 'text') console.log(block.text);
  }

  console.log('\n✓ Routed through PRXY with steel-browser pipeline.');
  console.log('  Check response headers for Payment-Receipt / x-prxy-receipt-id if enabled.');
}

main().catch((err) => {
  console.error('\n✗', err.message);
  console.error('  Ensure STEEL_API_KEY is set on the gateway and steel-browser is in PRXY_PIPE.');
  process.exit(1);
});