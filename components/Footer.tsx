import Link from 'next/link';

const quickLinks = [
  { href: '/history', label: 'Heritage' },
  { href: '/performance', label: 'Technology' },
  { href: '/pricing', label: 'Configure' },
  { href: '/experience', label: 'Experience' }
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="text-xs uppercase tracking-[0.4em] text-white/60">Porsche Atelier</div>
          <p className="mt-4 text-sm text-white/70">
            A flagship digital experience celebrating engineering precision and cinematic performance.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-white/60">Explore</div>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-white/60">Studio</div>
          <p className="mt-4 text-sm text-white/70">
            Crafted for immersive storytelling, motion-driven navigation, and luxury automotive art direction.
          </p>
        </div>
      </div>
    </footer>
  );
}
