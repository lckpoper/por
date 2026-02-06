"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function IntroLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-porsche-carbon text-white light:bg-porsche-ice light:text-porsche-night"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
            className="h-[2px] w-48 origin-left bg-gradient-to-r from-transparent via-white to-transparent light:via-black"
          />
          <span className="absolute bottom-16 text-xs uppercase tracking-[0.6em] text-white/60 light:text-black/60">
            Preparing performance
          </span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
