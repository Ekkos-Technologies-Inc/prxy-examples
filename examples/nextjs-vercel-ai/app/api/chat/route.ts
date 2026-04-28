import { anthropic } from '@ai-sdk/anthropic';
import { streamText, convertToModelMessages, type UIMessage } from 'ai';

export const runtime = 'nodejs';

/**
 * The integration is purely env-var driven.
 *
 * `@ai-sdk/anthropic` reads `ANTHROPIC_BASE_URL` and `ANTHROPIC_API_KEY`
 * from the environment automatically. Set them in `.env.local`:
 *
 *   ANTHROPIC_BASE_URL=https://api.prxy.monster
 *   ANTHROPIC_API_KEY=prxy_live_xxxxxxxxxxxxxxxxxxxxxxxx
 *
 * Zero code change.
 */
export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: anthropic('claude-sonnet-4-6'),
    system: 'You are a concise assistant.',
    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}
