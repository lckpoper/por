'use client';

import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isDark = theme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="group relative flex h-10 w-20 items-center rounded-full bg-white/10 px-2 transition hover:bg-white/20 dark:bg-white/10"
      aria-label="Toggle theme"
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-black shadow-lg"
        style={{ x: isDark ? 36 : 0 }}
      >
        {isDark ? '🌙' : '☀️'}
      </motion.span>
      <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-white/20 dark:ring-white/20" />
    </button>
  );
}
