'use client';

import { motion } from 'framer-motion';
import { SplitText } from '../components/SplitText';

const milestones = [
  { year: '1948', title: 'Birth of 356', detail: 'The first Porsche vehicle establishes the spirit.' },
  { year: '1963', title: '911 Legacy', detail: 'An icon is born with a silhouette that never fades.' },
  { year: '1970', title: 'Motorsport Era', detail: 'Dominating endurance racing with relentless discipline.' },
  { year: '2019', title: 'Taycan Debut', detail: 'Electric performance, unmistakably Porsche.' }
];

export default function HistoryPage() {
  return (
    <div className="pt-32">
      <section className="section-pad">
        <p className="text-xs uppercase tracking-[0.5em] text-steel">Heritage Timeline</p>
        <h1 className="mt-6 text-5xl font-display uppercase tracking-[0.1em] md:text-6xl">
          <SplitText text="Driven by legacy." />
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-steel">
          Explore an interactive chronicle of innovation, from the first hand-built legends to
          the modern electric future.
        </p>
      </section>

      <section className="section-pad py-20">
        <div className="grid gap-6">
          {milestones.map((milestone, index) => (
            <motion.div
              key={milestone.year}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-8"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-steel">{milestone.year}</p>
                  <h3 className="mt-3 text-2xl font-display uppercase tracking-[0.1em]">
                    {milestone.title}
                  </h3>
                </div>
                <p className="max-w-xl text-sm text-steel">{milestone.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
