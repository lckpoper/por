'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import Link from 'next/link';
import { ReactNode } from 'react';

interface MagneticButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export function MagneticButton({ href, children, className }: MagneticButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const offsetX = event.clientX - rect.left - rect.width / 2;
    const offsetY = event.clientY - rect.top - rect.height / 2;
    x.set(offsetX * 0.2);
    y.set(offsetY * 0.2);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Link href={href} className="inline-flex">
      <motion.span
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{ x: springX, y: springY }}
        className={
          className ??
          'group relative inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm uppercase tracking-[0.3em] text-white transition hover:border-white/60'
        }
      >
        {children}
        <span className="absolute inset-0 rounded-full opacity-0 transition group-hover:opacity-100">
          <span className="absolute inset-0 rounded-full border border-white/20" />
        </span>
      </motion.span>
    </Link>
  );
}
