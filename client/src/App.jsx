import { useEffect, useState } from 'react';

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function App() {
  const [health, setHealth] = useState('checking');

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${apiUrl}/api/health`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Health check failed');
        }
        return response.json();
      })
      .then(() => setHealth('online'))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setHealth('offline');
        }
      });

    return () => controller.abort();
  }, []);

  const statusLabel = {
    checking: 'Checking API',
    online: 'API online',
    offline: 'API offline',
  }[health];

  return (
    <main className="min-h-screen bg-paper text-ink">
      <div className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16">
        <p className="text-sm font-medium tracking-wide text-accent uppercase">
          Day 1 scaffold
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          CampusHire AI
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/80">
          Campus recruiting workspace for resume scans and interview practice.
          Authentication and model features are not wired up yet.
        </p>
        <p className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-sm">
          <span
            className={`h-2 w-2 rounded-full ${
              health === 'online'
                ? 'bg-accent'
                : health === 'offline'
                  ? 'bg-red-700'
                  : 'bg-amber-600'
            }`}
          />
          {statusLabel}
        </p>
      </div>
    </main>
  );
}
