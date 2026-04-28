import type { ReactNode } from 'react';

export const metadata = {
  title: 'prxy.monster + Vercel AI SDK',
  description: 'Streaming chat through prxy.monster',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
          background: '#0a0a0a',
          color: '#e8e8e8',
          minHeight: '100vh',
        }}
      >
        {children}
      </body>
    </html>
  );
}
