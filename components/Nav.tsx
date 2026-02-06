'use client';

import Link from 'next/link';
import { ThemeToggle } from './ThemeToggle';
import { motion } from 'framer-motion';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/models/911', label: '911' },
  { href: '/models/taycan', label: 'Taycan' },
  { href: '/models/cayenne', label: 'Cayenne' },
  { href: '/history', label: 'History' },
  { href: '/performance', label: 'Performance' },
  { href: '/pricing', label: 'Configurator' },
  { href: '/experience', label: 'Experience' }
];

export function Nav() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 top-0 z-40 w-full"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-xs uppercase tracking-[0.5em] text-white">
          Porsche
        </Link>
        <nav className="hidden items-center gap-6 text-xs uppercase tracking-[0.35em] text-white/70 lg:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <div className="hidden text-[10px] uppercase tracking-[0.3em] text-white/60 md:block">
            Digital Atelier
          </div>
          <ThemeToggle />
        </div>
      </div>
      <div className="mx-auto hidden h-px w-[90%] bg-gradient-to-r from-transparent via-white/20 to-transparent lg:block" />
    </motion.header>
  );
}
