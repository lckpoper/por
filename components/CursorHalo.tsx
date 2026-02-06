'use client';

import { useEffect, useState } from 'react';

export function CursorHalo() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed left-0 top-0 z-50 hidden h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember/10 blur-3xl md:block"
      style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
    />
  );
}
