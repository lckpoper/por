import { ModelHero } from "../../components/ModelHero";
import { SectionHeading } from "../../components/SectionHeading";

const stats = [
  { label: "0-100 km/h", value: "2.8s" },
  { label: "Range", value: "630 km" },
  { label: "Charging", value: "320 kW" }
];

const tech = [
  { title: "800V architecture", detail: "Ultra-fast charging with heat-managed performance.", value: "5 min" },
  { title: "Performance Battery Plus", detail: "93.4 kWh of precision-managed energy.", value: "93.4" },
  { title: "Adaptive sound", detail: "Synthetic performance audio tuned to acceleration.", value: "3D" }
];

export default function TaycanPage() {
  return (
    <main>
      <ModelHero
        model="Taycan Turbo"
        tagline="Pure electric performance"
        description="An electric flagship that delivers instantaneous torque with signature Porsche handling. A new era of speed, sculpted by light."
        stats={stats}
      />
      <section className="section-padding">
        <div className="container-screen grid gap-12 lg:grid-cols-[1.1fr,0.9fr]">
          <SectionHeading
            eyebrow="Electric intelligence"
            title="Energy management with motorsport precision"
            description="From launch control to recuperation, Taycan balances peak acceleration with sustainable performance for any journey."
          />
          <div className="grid gap-6">
            {tech.map((item) => (
              <div key={item.title} className="glass-panel rounded-3xl p-6">
                <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">{item.title}</p>
                <p className="mt-4 text-lg text-white/80 light:text-black/80">{item.detail}</p>
                <p className="mt-6 text-2xl font-display text-white light:text-porsche-night">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
