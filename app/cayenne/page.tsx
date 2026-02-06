import { ModelHero } from "../../components/ModelHero";
import { SectionHeading } from "../../components/SectionHeading";

const stats = [
  { label: "0-100 km/h", value: "3.3s" },
  { label: "Power", value: "680 PS" },
  { label: "Drive modes", value: "7" }
];

const capabilities = [
  "Adaptive air suspension with terrain response",
  "Panoramic cockpit with curved display",
  "Hybrid powertrain for torque-rich cruising",
  "Premium rear passenger experience"
];

export default function CayennePage() {
  return (
    <main>
      <ModelHero
        model="Cayenne Turbo E-Hybrid"
        tagline="Performance luxury SUV"
        description="Versatile power with a commanding presence. The Cayenne blends sports car dynamics with refined space and luxury comfort."
        stats={stats}
      />
      <section className="section-padding">
        <div className="container-screen grid gap-12 lg:grid-cols-[1fr,1fr]">
          <SectionHeading
            eyebrow="Adaptive luxury"
            title="Commanding space with dynamic precision"
            description="From city streets to alpine passes, every mode responds to the road with calculated confidence."
          />
          <ul className="grid gap-4 text-white/70 light:text-black/70">
            {capabilities.map((capability) => (
              <li key={capability} className="glass-panel rounded-2xl p-6">
                {capability}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
