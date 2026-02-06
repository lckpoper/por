"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import clsx from "clsx";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? theme !== "light" : true;

  const handleToggle = () => {
    if (locked || !overlayRef.current) return;
    const nextTheme = isDark ? "light" : "dark";
    setLocked(true);

    gsap.set(overlayRef.current, {
      scale: 0.2,
      opacity: 1,
      transformOrigin: "50% 50%"
    });

    gsap.to(overlayRef.current, {
      scale: 1.8,
      duration: 0.6,
      ease: "power4.out",
      onComplete: () => {
        setTheme(nextTheme);
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 0.4,
          ease: "power2.out",
          onComplete: () => setLocked(false)
        });
      }
    });
  };

  return (
    <div className="relative">
      <div
        ref={overlayRef}
        aria-hidden
        className={clsx(
          "pointer-events-none fixed inset-0 z-[65] opacity-0",
          isDark
            ? "bg-[radial-gradient(circle_at_center,rgba(246,246,248,0.9),rgba(246,246,248,0.2),transparent_70%)]"
            : "bg-[radial-gradient(circle_at_center,rgba(11,11,13,0.95),rgba(11,11,13,0.3),transparent_70%)]"
        )}
      />
      <button
        type="button"
        onClick={handleToggle}
        className={clsx(
          "relative inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.35em] text-white/90 transition hover:border-white/40 hover:bg-white/10",
          "light:border-black/20 light:bg-black/5 light:text-black/80 light:hover:border-black/40 light:hover:bg-black/10",
          className
        )}
      >
        <span className="h-2 w-2 rounded-full bg-white light:bg-black" />
        {isDark ? "Light" : "Dark"} Mode
      </button>
    </div>
  );
}
