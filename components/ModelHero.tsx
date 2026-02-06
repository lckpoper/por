import { MagneticButton } from "./MagneticButton";
import { AnimatedText } from "./AnimatedText";

interface ModelHeroProps {
  model: string;
  tagline: string;
  stats: Array<{ label: string; value: string }>;
  description: string;
}

export function ModelHero({ model, tagline, stats, description }: ModelHeroProps) {
  return (
    <section className="relative min-h-[80vh] overflow-hidden pt-40">
      <div className="absolute inset-0 bg-radial-lux opacity-70 light:bg-radial-silver" />
      <div className="noise-mask" />
      <div className="container-screen relative">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.5em] text-white/60 light:text-black/60">{tagline}</p>
          <AnimatedText text={model} className="mt-6 text-5xl font-display text-gradient md:text-7xl" />
          <p className="mt-6 text-lg text-white/70 light:text-black/70">{description}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <MagneticButton>Configure</MagneticButton>
            <MagneticButton className="border-white/40 bg-transparent">Discover</MagneticButton>
          </div>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-panel rounded-3xl p-6">
              <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">{stat.label}</p>
              <p className="mt-3 text-3xl font-display text-white light:text-porsche-night">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
