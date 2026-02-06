'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { MagneticButton } from './MagneticButton';
import { SplitText } from './SplitText';

type ModelPageProps = {
  name: string;
  tagline: string;
  image: string;
  stats: { label: string; value: string }[];
};

export function ModelPage({ name, tagline, image, stats }: ModelPageProps) {
  return (
    <div className="pt-32">
      <section className="section-pad grid min-h-[70vh] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.5em] text-steel">Model Series</p>
          <h1 className="mt-6 text-6xl font-display uppercase tracking-[0.08em] md:text-7xl">
            <SplitText text={name} />
          </h1>
          <p className="mt-6 text-lg text-steel">{tagline}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <MagneticButton label="Reserve Build Slot" href="/configurator" />
            <MagneticButton label="Performance Specs" href="/performance" className="text-ember" />
          </div>
        </div>
        <div className="relative min-h-[420px] overflow-hidden rounded-[36px]">
          <Image src={image} alt={`${name} hero`} fill className="object-cover" />
        </div>
      </section>

      <section className="section-pad py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -10 }}
              className="glass rounded-2xl p-6 text-center"
            >
              <p className="text-xs uppercase tracking-[0.4em] text-steel">{stat.label}</p>
              <p className="mt-4 text-3xl font-display uppercase tracking-[0.1em]">
                {stat.value}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
