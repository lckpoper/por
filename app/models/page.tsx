import Link from "next/link";
import { modelLineup } from "../../data/models";
import { SectionHeading } from "../../components/SectionHeading";
import { MagneticButton } from "../../components/MagneticButton";

export default function ModelsPage() {
  return (
    <main>
      <section className="section-padding pt-40">
        <div className="container-screen">
          <SectionHeading
            eyebrow="Model lineup"
            title="Flagship Porsche architecture"
            description="Choose a performance profile to explore detailed dossiers, cinematic visuals, and configurator-ready data." 
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {modelLineup.map((model) => (
              <Link
                key={model.slug}
                href={`/models/${model.slug}`}
                className="group glass-panel relative overflow-hidden rounded-[32px] p-8 transition hover:-translate-y-2"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 transition group-hover:opacity-100" />
                <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">{model.category}</p>
                <h3 className="mt-4 text-2xl font-display text-white light:text-porsche-night">{model.name}</h3>
                <p className="mt-4 text-sm text-white/70 light:text-black/70">{model.highlight}</p>
                <div className="mt-6 flex items-center justify-between text-xs uppercase tracking-[0.4em] text-white/50 light:text-black/50">
                  <span>Base</span>
                  <span>{model.basePrice}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-screen grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
          <SectionHeading
            eyebrow="Signature experiences"
            title="Design, performance, and cinematic data"
            description="Every model integrates interactive galleries, kinetic typography, and telemetry-inspired interfaces." 
          />
          <div className="glass-panel rounded-[32px] p-8">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Model intelligence</p>
            <p className="mt-6 text-2xl font-display text-white light:text-porsche-night">Adaptive modules</p>
            <p className="mt-4 text-sm text-white/70 light:text-black/70">
              Each dossier deploys a tailored motion system including parallax depth, scroll-based camera movement, and live configuration data.
            </p>
            <MagneticButton as={Link} href="/configurator" className="mt-8">
              Open configurator
            </MagneticButton>
          </div>
        </div>
      </section>
    </main>
  );
}
