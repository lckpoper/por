'use client';

import { motion } from 'framer-motion';
import { SplitText } from '../components/SplitText';

const trims = [
  { name: 'Sport Chrono', detail: 'Launch control, dynamic boost, motorsport response.' },
  { name: 'Aero Kit', detail: 'Carbon fiber aero surfaces sculpted for stability.' },
  { name: 'Signature Interior', detail: 'Hand-finished leather with bespoke stitching.' }
];

export default function ConfiguratorPage() {
  return (
    <div className="pt-32">
      <section className="section-pad">
        <p className="text-xs uppercase tracking-[0.5em] text-steel">Pricing & Configurator</p>
        <h1 className="mt-6 text-5xl font-display uppercase tracking-[0.1em] md:text-6xl">
          <SplitText text="Configure your icon." />
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-steel">
          Build a Porsche that mirrors your driving DNA. Select performance modules and artisan
          finishes, then lock your build slot.
        </p>
      </section>

      <section className="section-pad py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {trims.map((trim) => (
            <motion.div
              key={trim.name}
              whileHover={{ y: -10 }}
              className="glass rounded-2xl p-6"
            >
              <h3 className="text-lg font-semibold uppercase tracking-[0.3em]">
                {trim.name}
              </h3>
              <p className="mt-4 text-sm text-steel">{trim.detail}</p>
              <button className="mt-6 w-full rounded-full border border-white/20 py-3 text-xs uppercase tracking-[0.4em] transition hover:border-white/40">
                Add Package
              </button>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
