//C:\Users\rc2ju\Desktop\GitHub\nextjs-dashboard-1\app\dashboard\error.tsx
// per Copilot, 2026-12-27

'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main>
      <h2>Something went wrong.</h2>
      <p>{error.message}</p>
      <button onClick={() => reset()}>Try again</button>
    </main>
  );
}