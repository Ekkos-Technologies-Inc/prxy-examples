/**
 * Smallest possible example of the OpenAI SDK talking to prxy.monster.
 *
 * The only "integration" is the env vars in `.env`:
 *   OPENAI_BASE_URL=https://api.prxy.monster/v1
 *   OPENAI_API_KEY=<your prxy.monster key>
 *
 * The OpenAI SDK reads both env vars automatically — no constructor change.
 */

import OpenAI from 'openai';

const apiKey = process.env.PRXY_API_KEY ?? process.env.OPENAI_API_KEY;
if (!apiKey) {
  console.error('Set PRXY_API_KEY in .env (copy .env.example).');
  process.exit(1);
}

const client = new OpenAI({
  apiKey,
  // baseURL is also picked up from OPENAI_BASE_URL env var; we set it
  // explicitly here so the example reads top-to-bottom.
  baseURL: process.env.OPENAI_BASE_URL ?? 'https://api.prxy.monster/v1',
});

async function main() {
  console.log('→ Asking prxy.monster (model: gpt-4o-mini)...\n');

  const r = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: 'You are a concise assistant.' },
      { role: 'user', content: 'In one sentence: what is composable middleware?' },
    ],
  });

  console.log(r.choices[0]?.message?.content ?? '(no response)');
  console.log('\n✓ Routed through prxy.monster.');
}

main().catch((err) => {
  console.error('\n✗ Error:', err.message);
  console.error('  Check that PRXY_API_KEY is set and valid.');
  process.exit(1);
});
