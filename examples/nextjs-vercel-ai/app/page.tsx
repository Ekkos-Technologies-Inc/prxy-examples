'use client';

import { useChat } from '@ai-sdk/react';
import { useState } from 'react';

export default function Page() {
  const { messages, sendMessage, status } = useChat();
  const [input, setInput] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage({ text: input });
    setInput('');
  };

  const isLoading = status === 'submitted' || status === 'streaming';

  return (
    <main style={{ maxWidth: 720, margin: '40px auto', padding: '0 24px' }}>
      <h1 style={{ fontSize: 24, marginBottom: 4 }}>
        prxy<span style={{ color: '#0f6' }}>.monster</span> + Vercel AI SDK
      </h1>
      <p style={{ color: '#888', fontSize: 13, marginBottom: 32 }}>
        Streaming chat through prxy.monster — zero code change vs vanilla AI SDK.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
        {messages.map((m) => (
          <div
            key={m.id}
            style={{
              padding: '12px 14px',
              background: m.role === 'user' ? '#111' : '#0a1d12',
              border: '1px solid #222',
              borderRadius: 6,
            }}
          >
            <div
              style={{
                color: '#666',
                fontSize: 11,
                textTransform: 'uppercase',
                letterSpacing: 1,
                marginBottom: 4,
              }}
            >
              {m.role}
            </div>
            <div style={{ whiteSpace: 'pre-wrap' }}>
              {m.parts.map((part, i) =>
                part.type === 'text' ? <span key={i}>{part.text}</span> : null,
              )}
            </div>
          </div>
        ))}
        {isLoading && <div style={{ color: '#888', fontSize: 12 }}>thinking…</div>}
      </div>

      <form onSubmit={submit} style={{ display: 'flex', gap: 8 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything…"
          style={{
            flex: 1,
            padding: '12px 14px',
            background: '#111',
            border: '1px solid #333',
            borderRadius: 6,
            color: '#e8e8e8',
            fontSize: 14,
          }}
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          style={{
            padding: '12px 22px',
            background: '#0f6',
            color: '#000',
            border: 0,
            borderRadius: 6,
            fontWeight: 600,
            cursor: isLoading ? 'not-allowed' : 'pointer',
            opacity: isLoading || !input.trim() ? 0.6 : 1,
          }}
        >
          Send
        </button>
      </form>
    </main>
  );
}
