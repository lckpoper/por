"use client";

import { ElementType, MouseEvent, useRef } from "react";
import clsx from "clsx";

interface MagneticButtonProps {
  as?: ElementType;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  href?: string;
}

export function MagneticButton({
  as: Component = "button",
  className,
  children,
  onClick,
  type,
  href
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement & HTMLAnchorElement>(null);

  const handleMove = (event: MouseEvent<HTMLButtonElement & HTMLAnchorElement>) => {
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const deltaX = event.clientX - rect.left - rect.width / 2;
    const deltaY = event.clientY - rect.top - rect.height / 2;
    element.style.transform = `translate(${deltaX * 0.15}px, ${deltaY * 0.15}px)`;
  };

  const handleLeave = () => {
    const element = ref.current;
    if (!element) return;
    element.style.transform = "translate(0px, 0px)";
  };

  return (
    <Component
      ref={ref}
      href={href}
      type={type}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={clsx(
        "relative inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm uppercase tracking-[0.35em] transition duration-500 hover:border-white/30 hover:bg-white/10",
        "light:border-black/10 light:bg-black/5 light:hover:border-black/30 light:hover:bg-black/10",
        className
      )}
    >
      <span className="pointer-events-none">{children}</span>
    </Component>
  );
}
