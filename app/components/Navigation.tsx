'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

const links = [
  { href: '/', label: 'Home' },
  { href: '/models/911', label: '911' },
  { href: '/models/taycan', label: 'Taycan' },
  { href: '/models/cayenne', label: 'Cayenne' },
  { href: '/history', label: 'History' },
  { href: '/performance', label: 'Performance' },
  { href: '/configurator', label: 'Configurator' },
  { href: '/experience', label: 'Experience' }
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <header className="fixed left-0 top-0 z-40 w-full">
      <div className="section-pad flex items-center justify-between py-6">
        <div className="text-xs uppercase tracking-[0.5em] text-steel">
          Porsche Digital Atelier
        </div>
        <nav className="hidden items-center gap-6 text-xs uppercase tracking-[0.35em] text-steel md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  'transition hover:text-white',
                  active && 'text-white'
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="md:hidden text-xs uppercase tracking-[0.3em] text-steel">Menu</div>
      </div>
    </header>
  );
}
