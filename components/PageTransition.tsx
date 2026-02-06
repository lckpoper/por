"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 80, scale: 0.98, filter: "blur(18px)", rotateX: -8 }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)", rotateX: 0 }}
        exit={{ opacity: 0, y: -60, scale: 1.02, filter: "blur(16px)", rotateX: 6 }}
        transition={{ duration: 0.9, ease: [0.25, 0.1, 0.2, 1] }}
        className="min-h-screen will-change-transform"
        style={{ transformPerspective: 1200 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
