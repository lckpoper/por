import Link from 'next/link';

const items = [
  { href: '/history', label: 'Heritage' },
  { href: '/performance', label: 'Engineering' },
  { href: '/configurator', label: 'Configurator' },
  { href: '/experience', label: 'Experience' }
];

export function Footer() {
  return (
    <footer className="section-pad border-t border-white/10 py-14">
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-semibold uppercase tracking-[0.4em]">Porsche Atelier</p>
          <p className="mt-3 text-sm text-steel">
            Crafted as a cinematic digital flagship for luxury performance.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-xs uppercase tracking-[0.3em] text-steel">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-white">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
