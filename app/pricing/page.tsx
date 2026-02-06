import { SectionHeading } from "../../components/SectionHeading";
import { MagneticButton } from "../../components/MagneticButton";

const packages = [
  { name: "Sport Chrono", price: "$8,500", detail: "Launch control, performance display, dynamic drive modes." },
  { name: "Carbon Design", price: "$12,000", detail: "Carbon exterior pack with satin metallic finishes." },
  { name: "Luxury Grand Tour", price: "$9,200", detail: "Extended leather, ambient lighting, premium audio." }
];

const pricing = [
  { label: "Base 911 Carrera", value: "$114,400" },
  { label: "Taycan Turbo", value: "$160,800" },
  { label: "Cayenne Turbo E-Hybrid", value: "$145,000" }
];

export default function PricingPage() {
  return (
    <main>
      <section className="section-padding pt-40">
        <div className="container-screen grid gap-12 lg:grid-cols-[1fr,1fr]">
          <SectionHeading
            eyebrow="Pricing & configurator"
            title="Build your Porsche with precision"
            description="Curated packages and transparent pricing engineered for effortless selection and premium personalization."
          />
          <div className="glass-panel rounded-3xl p-8">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Estimated price</p>
            <p className="mt-4 text-4xl font-display text-white light:text-porsche-night">$189,500</p>
            <p className="mt-2 text-sm text-white/60 light:text-black/60">Includes flagship performance package and curated interior.</p>
            <div className="mt-6 space-y-4 text-sm text-white/70 light:text-black/70">
              <div className="flex items-center justify-between">
                <span>Exterior</span>
                <span>Ruby Star Neo</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Interior</span>
                <span>Club leather</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Wheels</span>
                <span>21" Turbo Aero</span>
              </div>
            </div>
            <MagneticButton className="mt-8 w-full">Reserve configuration</MagneticButton>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-screen grid gap-12 lg:grid-cols-[1fr,1fr]">
          <div>
            <h2 className="text-3xl font-display text-white light:text-porsche-night">Signature packages</h2>
            <div className="mt-8 space-y-6">
              {packages.map((pack) => (
                <div key={pack.name} className="glass-panel rounded-3xl p-6">
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-display text-white light:text-porsche-night">{pack.name}</p>
                    <p className="text-sm uppercase tracking-[0.3em] text-white/60 light:text-black/60">{pack.price}</p>
                  </div>
                  <p className="mt-3 text-sm text-white/70 light:text-black/70">{pack.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-display text-white light:text-porsche-night">Model pricing</h2>
            <div className="mt-8 grid gap-4">
              {pricing.map((item) => (
                <div key={item.label} className="glass-panel rounded-2xl p-6">
                  <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">{item.label}</p>
                  <p className="mt-4 text-2xl font-display text-white light:text-porsche-night">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
