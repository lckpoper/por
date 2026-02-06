'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface ScrollSequenceProps {
  items: { title: string; description: string }[];
}

gsap.registerPlugin(ScrollTrigger);

export function ScrollSequence({ items }: ScrollSequenceProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const cards = Array.from(container.querySelectorAll('[data-card]'));

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            end: 'top 40%'
          },
          delay: index * 0.1
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="grid gap-6 md:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.title}
          data-card
          className="glass-panel gradient-ring rounded-2xl p-6 text-white/80 shadow-soft"
        >
          <h3 className="text-lg uppercase tracking-[0.2em] text-white">{item.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-white/70">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
