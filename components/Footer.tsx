import Link from "next/link";

const links = [
  { href: "/models", label: "Models" },
  { href: "/performance", label: "Performance" },
  { href: "/configurator", label: "Configurator" },
  { href: "/history", label: "Heritage" },
  { href: "/experience", label: "Experience" }
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-16 light:border-black/10">
      <div className="container-screen grid gap-10 lg:grid-cols-[2fr,1fr,1fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Porsche Digital Flagship</p>
          <h3 className="mt-4 text-2xl font-display text-white light:text-porsche-night">
            Crafted as an immersive automotive platform with cinematic motion, data-rich interfaces, and engineering-grade detail.
          </h3>
        </div>
        <div className="space-y-3 text-sm text-white/70 light:text-black/70">
          <p>Stuttgart, Germany</p>
          <p>Performance design atelier</p>
          <p>Digital concierge +49 711 911 000</p>
        </div>
        <div className="flex flex-col gap-3 text-sm uppercase tracking-[0.3em] text-white/60 light:text-black/60">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-white light:hover:text-black">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
