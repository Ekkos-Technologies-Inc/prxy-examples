/**
 * Smallest possible example of the Anthropic SDK talking to prxy.monster.
 *
 * The only "integration" is the env vars in `.env`:
 *   ANTHROPIC_BASE_URL=https://api.prxy.monster
 *   ANTHROPIC_API_KEY=<your prxy.monster key>
 *
 * The Anthropic SDK reads both env vars automatically — no constructor change.
 */

import Anthropic from '@anthropic-ai/sdk';

const apiKey = process.env.PRXY_API_KEY ?? process.env.ANTHROPIC_API_KEY;
if (!apiKey) {
  console.error('Set PRXY_API_KEY in .env (copy .env.example).');
  process.exit(1);
}

const client = new Anthropic({
  apiKey,
  // baseURL is also picked up from ANTHROPIC_BASE_URL env var; we set it
  // explicitly here so the example reads top-to-bottom.
  baseURL: process.env.ANTHROPIC_BASE_URL ?? 'https://api.prxy.monster',
});

async function main() {
  console.log('→ Asking prxy.monster (model: claude-sonnet-4-6)...\n');

  const msg = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 256,
    system: 'You are a concise assistant.',
    messages: [
      { role: 'user', content: 'In one sentence: what is composable middleware?' },
    ],
  });

  const text = msg.content
    .filter((block): block is Anthropic.TextBlock => block.type === 'text')
    .map((block) => block.text)
    .join('');

  console.log(text || '(no response)');
  console.log('\n✓ Routed through prxy.monster.');
}

main().catch((err) => {
  console.error('\n✗ Error:', err.message);
  console.error('  Check that PRXY_API_KEY is set and valid.');
  process.exit(1);
});
