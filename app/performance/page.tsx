'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { SplitText } from '../components/SplitText';

const tech = [
  {
    title: 'Active Aero',
    detail: 'Dynamic surfaces orchestrate downforce for instant grip.'
  },
  {
    title: 'Hybrid Intelligence',
    detail: 'Energy recovery and torque vectoring for continuous thrust.'
  },
  {
    title: 'Chassis Control',
    detail: 'Adaptive damping reads the road 1000x per second.'
  }
];

export default function PerformancePage() {
  return (
    <div className="pt-32">
      <section className="section-pad grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.5em] text-steel">Performance & Technology</p>
          <h1 className="mt-6 text-5xl font-display uppercase tracking-[0.1em] md:text-6xl">
            <SplitText text="Precision in every vector." />
          </h1>
          <p className="mt-6 text-lg text-steel">
            Porsche technology is crafted for relentless control. From active aerodynamics to
            predictive chassis systems, each component is tuned for emotion and speed.
          </p>
        </div>
        <div className="relative min-h-[360px] overflow-hidden rounded-[32px]">
          <Image
            src="https://images.unsplash.com/photo-1489515217757-5fd1be406fef?q=80&w=2070&auto=format&fit=crop"
            alt="Porsche performance"
            fill
            className="object-cover"
          />
        </div>
      </section>

      <section className="section-pad py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {tech.map((item) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -10 }}
              className="glass rounded-2xl p-6"
            >
              <h3 className="text-lg font-semibold uppercase tracking-[0.3em]">
                {item.title}
              </h3>
              <p className="mt-4 text-sm text-steel">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
