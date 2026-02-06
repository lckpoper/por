import { MagneticButton } from './MagneticButton';
import { SplitText } from './SplitText';

interface ModelHeroProps {
  name: string;
  tagline: string;
  description: string;
  stats: { label: string; value: string }[];
}

export function ModelHero({ name, tagline, description, stats }: ModelHeroProps) {
  return (
    <section className="relative min-h-[70vh] overflow-hidden bg-black/50 px-6 py-20">
      <div className="mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="text-xs uppercase tracking-[0.5em] text-white/60">Model series</div>
          <h1 className="mt-6 text-4xl font-semibold uppercase tracking-[0.25em] text-white md:text-5xl">
            <SplitText text={`${name} ${tagline}`} />
          </h1>
          <p className="mt-6 text-base text-white/70">{description}</p>
          <div className="mt-10 flex flex-wrap gap-6">
            <MagneticButton href="/pricing">Configure</MagneticButton>
            <MagneticButton href="/performance" className="gradient-ring relative inline-flex items-center gap-3 rounded-full px-6 py-3 text-xs uppercase tracking-[0.35em] text-white">
              Performance
            </MagneticButton>
          </div>
        </div>
        <div className="glass-panel rounded-3xl p-8">
          <div className="text-xs uppercase tracking-[0.4em] text-white/60">Core metrics</div>
          <div className="mt-6 grid gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center justify-between text-sm uppercase tracking-[0.3em] text-white/70">
                <span>{stat.label}</span>
                <span className="text-lg font-semibold text-white">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
