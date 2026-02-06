'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { MagneticButton } from './components/MagneticButton';
import { SplitText } from './components/SplitText';

const gallery = [
  {
    title: 'Precision Aerodynamics',
    detail: 'Sculpted airflow, engineered downforce.'
  },
  {
    title: 'Motorsport DNA',
    detail: 'Track-born power, street-bred control.'
  },
  {
    title: 'Electric Momentum',
    detail: 'Instant torque with silent intensity.'
  }
];

export default function HomePage() {
  const { scrollYProgress } = useScroll();
  const heroScale = useTransform(scrollYProgress, [0, 0.35], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <div className="bg-[var(--background)]">
      <section className="hero-grid relative flex min-h-screen items-center overflow-hidden">
        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="absolute inset-0"
        >
          <Image
            src="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2070&auto=format&fit=crop"
            alt="Porsche cinematic hero"
            fill
            priority
            className="object-cover opacity-60"
          />
        </motion.div>
        <div className="relative z-10 section-pad w-full pt-40">
          <p className="text-xs uppercase tracking-[0.6em] text-steel">Porsche Flagship</p>
          <h1 className="mt-6 text-5xl font-display uppercase tracking-[0.08em] md:text-7xl lg:text-8xl">
            <SplitText text="Cinematic Performance Sculpted in Motion" />
          </h1>
          <p className="mt-6 max-w-xl text-lg text-steel">
            The new multi-sensory Porsche experience merges precision engineering with immersive
            storytelling. Scroll to awaken every chamber of power.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <MagneticButton label="Explore 911" href="/models/911" />
            <MagneticButton label="Build Your Porsche" href="/configurator" className="text-ember" />
          </div>
          <div className="mt-16 flex items-center gap-6 text-xs uppercase tracking-[0.4em] text-steel">
            <span className="scroll-indicator">Scroll</span>
            <span className="h-[1px] w-20 bg-white/30" />
          </div>
        </div>
      </section>

      <section className="section-pad relative py-28">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-steel">Engineering Precision</p>
            <h2 className="mt-6 text-4xl font-display uppercase tracking-[0.1em] md:text-5xl">
              <SplitText text="Anatomy of Speed" />
            </h2>
            <p className="mt-6 text-lg text-steel">
              We translate Porsche performance into a sculpted digital atelier. Every scroll
              accelerates, every transition shifts like a dual-clutch response.
            </p>
          </div>
          <div className="grid gap-6">
            {gallery.map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4 }}
                className="glass rounded-2xl p-6"
              >
                <h3 className="text-lg font-semibold uppercase tracking-[0.3em]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-steel">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden py-28">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[360px] overflow-hidden rounded-3xl">
            <Image
              src="https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1887&auto=format&fit=crop"
              alt="Porsche detail"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-steel">Performance Theater</p>
            <h2 className="mt-6 text-4xl font-display uppercase tracking-[0.1em] md:text-5xl">
              <SplitText text="Sound. Torque. Emotion." />
            </h2>
            <p className="mt-6 text-lg text-steel">
              An orchestration of motion, built with kinetic typography, parallax depth, and
              cinematic transitions that feel like a launch control sequence.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 text-xs uppercase tracking-[0.4em]">
              <span className="rounded-full border border-white/10 px-4 py-2">Launch Control</span>
              <span className="rounded-full border border-white/10 px-4 py-2">Hybrid Tech</span>
              <span className="rounded-full border border-white/10 px-4 py-2">Adaptive Aero</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad py-28">
        <div className="grid gap-10 lg:grid-cols-3">
          {['911 Carrera', 'Taycan Turbo', 'Cayenne S'].map((model) => (
            <motion.div
              key={model}
              whileHover={{ y: -12 }}
              className="glass rounded-3xl p-8"
            >
              <p className="text-xs uppercase tracking-[0.4em] text-steel">Model</p>
              <h3 className="mt-4 text-3xl font-display uppercase tracking-[0.1em]">
                {model}
              </h3>
              <p className="mt-4 text-sm text-steel">
                Tailored to the driver who demands precision luxury and race-honed intelligence.
              </p>
              <a href="/models/911" className="mt-8 inline-flex text-xs uppercase tracking-[0.4em]">
                Discover →
              </a>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
