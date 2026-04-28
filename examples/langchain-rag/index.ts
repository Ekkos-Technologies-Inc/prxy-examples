/**
 * LangChain JS RAG pipeline routed through prxy.monster.
 *
 * The integration is one constructor arg: `clientOptions: { baseURL: ... }`.
 * Every chain built on this LLM inherits the routing.
 *
 * What this demonstrates:
 *  1. A tiny in-memory "knowledge store" of FAQ-style docs.
 *  2. A retrieval step (keyword scoring; embeddings would be heavier than this example needs).
 *  3. Two consecutive questions — the second similar to the first.
 *
 * The semantic-cache module on prxy.monster will hit on the second question
 * even though the wording differs.
 */

import { ChatAnthropic } from '@langchain/anthropic';
import { ChatPromptTemplate } from '@langchain/core/prompts';
import { StringOutputParser } from '@langchain/core/output_parsers';

const apiKey = process.env.PRXY_API_KEY;
if (!apiKey) {
  console.error('Set PRXY_API_KEY in .env (copy .env.example).');
  process.exit(1);
}

// THE INTEGRATION — one constructor arg.
const llm = new ChatAnthropic({
  model: 'claude-sonnet-4-6',
  apiKey,
  clientOptions: {
    baseURL: 'https://api.prxy.monster',
  },
});

// Tiny "knowledge base" — pretend this is a vector DB.
const docs = [
  { id: 'pricing', text: 'prxy.monster has a free tier of 50k tokens/month, Pro at $20/mo, and Team at $99/mo.' },
  { id: 'modules', text: 'Six modules ship today: mcp-optimizer, semantic-cache, exact-cache, patterns, ipc, cost-guard. Six more in v1.1.' },
  { id: 'local',   text: 'The local edition runs as a single Docker container with SQLite. MIT licensed, zero telemetry.' },
  { id: 'byok',    text: 'BYOK is supported — bring your own provider key, prxy.monster does not resell tokens.' },
];

// Crude retrieval — score by keyword overlap. (Real RAG would use embeddings.)
function retrieve(query: string, k = 2) {
  const qWords = new Set(query.toLowerCase().match(/\w+/g) ?? []);
  return docs
    .map((d) => ({
      doc: d,
      score: (d.text.toLowerCase().match(/\w+/g) ?? []).filter((w) => qWords.has(w)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map((s) => s.doc);
}

const prompt = ChatPromptTemplate.fromMessages([
  ['system', 'Answer the user using ONLY the context below. Be concise.\n\nContext:\n{context}'],
  ['user', '{question}'],
]);

const chain = prompt.pipe(llm).pipe(new StringOutputParser());

async function ask(question: string) {
  const retrieved = retrieve(question);
  const context = retrieved.map((d) => `- (${d.id}) ${d.text}`).join('\n');

  console.log(`\n? ${question}`);
  console.log(`  retrieved: ${retrieved.map((d) => d.id).join(', ')}`);

  const t0 = Date.now();
  const answer = await chain.invoke({ context, question });
  const elapsed = Date.now() - t0;

  console.log(`  answer (${elapsed}ms): ${answer}`);
}

async function main() {
  console.log('→ LangChain RAG via prxy.monster\n');
  console.log('Asking the same question twice with slight variation —');
  console.log('the semantic-cache module should make round 2 much faster.\n');

  await ask('How much does prxy.monster cost?');
  await ask('What is the pricing for prxy.monster?');

  console.log('\n✓ Done. Check prxy.monster dashboard for cache hit stats.');
}

main().catch((err) => {
  console.error('\n✗ Error:', err.message);
  process.exit(1);
});
