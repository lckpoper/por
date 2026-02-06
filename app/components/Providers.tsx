'use client';

import { useEffect, useState } from 'react';
import Lenis from 'lenis';

export function Providers({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    return (localStorage.getItem('theme') as 'dark' | 'light') ?? 'dark';
  });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.3,
      smoothWheel: true,
      smoothTouch: false
    });

    let frame: number;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div>
      <button
        type="button"
        aria-label="Toggle theme"
        className="fixed right-6 top-6 z-50 h-10 w-10 rounded-full border border-white/10 bg-[color:var(--card)] text-[color:var(--foreground)] text-xs uppercase tracking-[0.3em] backdrop-blur transition hover:scale-105 hover:border-white/40"
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      >
        {theme === 'dark' ? 'D' : 'L'}
      </button>
      {children}
    </div>
  );
}
