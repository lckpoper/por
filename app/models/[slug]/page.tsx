import Link from "next/link";
import { notFound } from "next/navigation";
import { modelLineup, modelThemes } from "../../../data/models";
import { SectionHeading } from "../../../components/SectionHeading";
import { MagneticButton } from "../../../components/MagneticButton";

interface ModelPageProps {
  params: { slug: string };
}

export default function ModelPage({ params }: ModelPageProps) {
  const model = modelLineup.find((item) => item.slug === params.slug);
  if (!model) {
    notFound();
  }
  const theme = modelThemes[model.slug as keyof typeof modelThemes];

  return (
    <main>
      <section className="relative min-h-[85vh] overflow-hidden pt-40">
        <div className={`absolute inset-0 bg-gradient-to-br ${theme?.accent ?? "from-porsche-red/20 via-white/10 to-transparent"}`} />
        <div className="noise-mask" />
        <div className="container-screen relative grid gap-12 lg:grid-cols-[1.1fr,0.9fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.6em] text-white/60 light:text-black/60">{model.heroLabel}</p>
            <h1 className="mt-6 text-5xl font-display text-gradient md:text-7xl">{model.name}</h1>
            <p className="mt-6 text-lg text-white/70 light:text-black/70">{model.description}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <MagneticButton as={Link} href="/configurator">Configure</MagneticButton>
              <MagneticButton as={Link} href="/models" className="border-white/40 bg-transparent">
                Back to models
              </MagneticButton>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {model.metrics.map((metric) => (
                <div key={metric.label} className="hud-panel">
                  <p className="text-[10px] uppercase tracking-[0.4em] text-white/60 light:text-black/60">{metric.label}</p>
                  <p className="mt-2 text-xl font-display text-white light:text-porsche-night">{metric.value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-10 right-0 h-[320px] w-[320px] rounded-full border border-white/20 opacity-40 light:border-black/20" />
            <div className="absolute top-20 right-20 h-[240px] w-[240px] rounded-full border border-white/10 opacity-40 light:border-black/10" />
            <div className="glass-panel relative mt-12 rounded-[32px] p-8">
              <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Signature highlight</p>
              <p className="mt-6 text-3xl font-display text-white light:text-porsche-night">{model.highlight}</p>
              <div className="mt-6 space-y-4 text-sm text-white/70 light:text-black/70">
                {model.specs.map((spec) => (
                  <div key={spec.title}>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/60 light:text-black/60">{spec.title}</p>
                    <p className="mt-2">{spec.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-screen grid gap-10 lg:grid-cols-[0.9fr,1.1fr]">
          <SectionHeading
            eyebrow="Performance stack"
            title="Track-ready intelligence"
            description="Active aero, torque distribution, and chassis control operate as a synchronized motion system." 
          />
          <div className="grid gap-6">
            {model.specs.map((spec) => (
              <div key={spec.title} className="glass-panel rounded-[28px] p-6">
                <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">{spec.title}</p>
                <p className="mt-3 text-lg text-white/80 light:text-black/80">{spec.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export function generateStaticParams() {
  return modelLineup.map((model) => ({ slug: model.slug }));
}
