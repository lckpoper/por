'use client';

import { useEffect, useState } from 'react';

const code = ['p', 'o', 'r', 's', 'c', 'h', 'e'];

export function EasterEgg() {
  const [active, setActive] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (key === code[progress]) {
        const next = progress + 1;
        if (next === code.length) {
          setActive(true);
          setProgress(0);
        } else {
          setProgress(next);
        }
      } else {
        setProgress(0);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [progress]);

  if (!active) return null;

  return (
    <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ember px-6 py-3 text-xs uppercase tracking-[0.35em] text-white shadow-glow">
      Hidden launch mode unlocked.
    </div>
  );
}
