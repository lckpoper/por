'use client';

import { motion } from 'framer-motion';

export function SplitText({ text, className }: { text: string; className?: string }) {
  const words = text.split(' ');

  return (
    <span className={className}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{
            duration: 0.7,
            delay: index * 0.06,
            ease: [0.16, 1, 0.3, 1]
          }}
          viewport={{ once: true }}
          className="inline-block mr-3"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}
