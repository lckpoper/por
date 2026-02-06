'use client';

import { motion } from 'framer-motion';
import { SplitText } from '../components/SplitText';

const moments = [
  {
    title: 'Porsche Studio Sessions',
    detail: 'Private atelier showcases with bespoke consults.'
  },
  {
    title: 'Track Immersion',
    detail: 'Telemetry-guided laps with Porsche instructors.'
  },
  {
    title: 'Ownership Concierge',
    detail: 'Dedicated digital concierge with on-demand support.'
  }
];

export default function ExperiencePage() {
  return (
    <div className="pt-32">
      <section className="section-pad">
        <p className="text-xs uppercase tracking-[0.5em] text-steel">About & Experience</p>
        <h1 className="mt-6 text-5xl font-display uppercase tracking-[0.1em] md:text-6xl">
          <SplitText text="Beyond ownership." />
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-steel">
          Porsche ownership is a curated journey of exclusive access, engineered hospitality, and
          immersive driving artistry.
        </p>
      </section>

      <section className="section-pad py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {moments.map((moment) => (
            <motion.div
              key={moment.title}
              whileHover={{ y: -10 }}
              className="glass rounded-2xl p-6"
            >
              <h3 className="text-lg font-semibold uppercase tracking-[0.3em]">
                {moment.title}
              </h3>
              <p className="mt-4 text-sm text-steel">{moment.detail}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
