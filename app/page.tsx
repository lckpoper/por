import { MagneticButton } from '../components/MagneticButton';
import { SectionIntro } from '../components/SectionIntro';
import { SplitText } from '../components/SplitText';
import { ScrollSequence } from '../components/ScrollSequence';

const highlights = [
  {
    title: 'Cinematic Aerodynamics',
    description: 'Active surfaces sculpt airflow in real time, carving a razor-sharp silhouette at speed.'
  },
  {
    title: 'Precision Cockpit',
    description: 'Driver-first instrumentation blends analog soul with seamless digital tactility.'
  },
  {
    title: 'Motorsport DNA',
    description: 'Track-proven engineering tuned for everyday mastery and long-distance poise.'
  }
];

const models = [
  {
    title: '911 Carrera S',
    subtitle: 'The icon refined.',
    href: '/models/911'
  },
  {
    title: 'Taycan Turbo',
    subtitle: 'Electric acceleration, uncompromised.',
    href: '/models/taycan'
  },
  {
    title: 'Cayenne S',
    subtitle: 'Luxury performance utility.',
    href: '/models/cayenne'
  }
];

export default function HomePage() {
  return (
    <div className="bg-hero-gradient text-white">
      <section className="relative min-h-screen overflow-hidden px-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col justify-center gap-12 pt-20 md:pt-32">
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-[0.5em] text-white/60">Flagship experience</div>
            <h1 className="mt-6 text-4xl font-semibold uppercase tracking-[0.25em] md:text-6xl">
              <SplitText text="Porsche engineered for cinematic motion." />
            </h1>
            <p className="mt-6 text-base text-white/70 md:text-lg">
              A multi-sensory digital atelier showcasing speed-driven precision, timeless heritage, and
              future-forward performance.
            </p>
            <div className="mt-10 flex flex-wrap gap-6">
              <MagneticButton href="/performance">Enter Performance</MagneticButton>
              <MagneticButton href="/pricing" className="gradient-ring relative inline-flex items-center gap-3 rounded-full px-6 py-3 text-xs uppercase tracking-[0.35em] text-white">
                Configure Yours
              </MagneticButton>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
            <div className="glass-panel rounded-3xl p-8">
              <div className="text-xs uppercase tracking-[0.4em] text-white/60">Live telemetry</div>
              <div className="mt-6 grid grid-cols-3 gap-6 text-center">
                {[
                  { label: '0-100', value: '2.8s' },
                  { label: 'Range', value: '514km' },
                  { label: 'Power', value: '640hp' }
                ].map((item) => (
                  <div key={item.label}>
                    <div className="text-2xl font-semibold text-white">{item.value}</div>
                    <div className="mt-1 text-xs uppercase tracking-[0.3em] text-white/60">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-8">
              <div className="text-xs uppercase tracking-[0.4em] text-white/60">Cinematic axis</div>
              <div className="mt-6 h-40 w-full rounded-2xl bg-gradient-to-br from-ember/60 via-white/10 to-transparent" />
              <p className="mt-6 text-sm text-white/70">
                Sculpted light bands signal a new era of performance electrification.
              </p>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-12 flex items-center justify-center text-xs uppercase tracking-[0.4em] text-white/50">
          Scroll to accelerate
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-16">
          <SectionIntro
            label="Crafted narrative"
            title={
              <>
                Engineering poetry <span className="text-ember">in motion</span>
              </>
            }
            description="From midnight sprints to alpine ascents, every surface, light, and line is choreographed for performance-driven storytelling."
          />
          <ScrollSequence items={highlights} />
        </div>
      </section>

      <section className="bg-black/60 px-6 py-24">
        <div className="mx-auto grid w-full max-w-6xl gap-12 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionIntro
              label="Model spectrum"
              title={
                <>
                  Iconic silhouettes, <span className="text-ember">future precision</span>
                </>
              }
              description="Explore the lineup through cinematic, tactile interactions designed to feel like the cockpit itself."
            />
          </div>
          <div className="space-y-6">
            {models.map((model) => (
              <div key={model.title} className="glass-panel rounded-2xl p-6">
                <div className="text-xs uppercase tracking-[0.4em] text-white/60">Model</div>
                <h3 className="mt-3 text-2xl font-semibold text-white">{model.title}</h3>
                <p className="mt-2 text-sm text-white/70">{model.subtitle}</p>
                <div className="mt-6">
                  <MagneticButton href={model.href}>Explore</MagneticButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
          <SectionIntro
            label="Immersive performance"
            title={
              <>
                Speed-driven <span className="text-ember">motion language</span>
              </>
            }
            description="Smooth scroll, kinetic typography, and cinematic parallax create a continuous multi-page journey."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Adaptive Lighting',
                description: 'UI illumination responds to theme, motion, and depth cues.'
              },
              {
                title: 'Dynamic Layouts',
                description: 'Sections morph as you accelerate through the narrative.'
              },
              {
                title: 'Precision UX',
                description: 'Magnetic controls and tactile interactions signal premium intent.'
              }
            ].map((item) => (
              <div key={item.title} className="gradient-ring rounded-2xl bg-white/5 p-6">
                <h3 className="text-lg uppercase tracking-[0.2em] text-white">{item.title}</h3>
                <p className="mt-3 text-sm text-white/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
