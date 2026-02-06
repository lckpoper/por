"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/models", label: "Models" },
  { href: "/performance", label: "Performance" },
  { href: "/configurator", label: "Configurator" },
  { href: "/history", label: "History" },
  { href: "/experience", label: "Experience" }
];

export function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-screen">
        <div
          className={clsx(
            "flex items-center justify-between rounded-full border border-white/5 px-6 py-4 transition",
            scrolled
              ? "bg-black/60 backdrop-blur-xl light:bg-white/70"
              : "bg-black/20 backdrop-blur-md light:bg-white/40"
          )}
        >
          <Link href="/" className="text-xs uppercase tracking-[0.6em] text-white/80 light:text-black/80">
            Porsche
          </Link>
          <nav className="hidden items-center gap-6 lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "text-[11px] uppercase tracking-[0.35em] text-white/60 transition hover:text-white",
                  "light:text-black/60 light:hover:text-black",
                  pathname === link.href && "text-white light:text-black"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/configurator"
              className="hidden rounded-full border border-white/20 px-4 py-2 text-[11px] uppercase tracking-[0.35em] text-white/80 transition hover:border-white/40 hover:bg-white/10 light:border-black/20 light:text-black/70 light:hover:border-black/40 light:hover:bg-black/10 md:inline-flex"
            >
              Build
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
