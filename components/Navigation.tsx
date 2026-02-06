"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { MagneticButton } from "./MagneticButton";

const links = [
  { href: "/", label: "Homepage" },
  { href: "/911", label: "911" },
  { href: "/taycan", label: "Taycan" },
  { href: "/cayenne", label: "Cayenne" },
  { href: "/history", label: "History" },
  { href: "/performance", label: "Performance" },
  { href: "/pricing", label: "Pricing" },
  { href: "/experience", label: "Experience" }
];

export function Navigation() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? theme !== "light" : true;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-screen">
        <div className="flex items-center justify-between py-6">
          <Link href="/" className="text-sm uppercase tracking-[0.5em] text-white/80 light:text-black/80">
            Porsche
          </Link>
          <nav className="hidden items-center gap-6 lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs uppercase tracking-[0.3em] text-white/70 transition hover:text-white light:text-black/60 light:hover:text-black"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <MagneticButton
              as="button"
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="glass-panel rounded-full px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/90 light:text-black/80"
            >
              {isDark ? "Light" : "Dark"} Mode
            </MagneticButton>
          </div>
        </div>
      </div>
    </header>
  );
}
