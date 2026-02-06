'use client';

import { useRef } from 'react';
import clsx from 'clsx';

type MagneticButtonProps = {
  label: string;
  href?: string;
  className?: string;
};

export function MagneticButton({ label, href = '#', className }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    element.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  };

  const handleLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'translate(0px, 0px)';
    }
  };

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={clsx(
        'inline-flex items-center gap-3 rounded-full border border-white/15 px-6 py-3 text-xs uppercase tracking-[0.4em] text-white transition duration-300 hover:border-white/40 hover:shadow-glow',
        className
      )}
    >
      {label}
      <span className="text-ember">→</span>
    </a>
  );
}
