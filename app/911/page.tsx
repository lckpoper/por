import { ModelHero } from "../../components/ModelHero";
import { SectionHeading } from "../../components/SectionHeading";

const stats = [
  { label: "0-100 km/h", value: "2.7s" },
  { label: "Power", value: "650 PS" },
  { label: "Top speed", value: "330 km/h" }
];

const features = [
  "Adaptive aerodynamics with active rear wing",
  "Torque vectoring with rear-axle steering",
  "Race-derived ceramic composite brakes",
  "Heritage interior with digital cockpit overlay"
];

export default function NineOneOnePage() {
  return (
    <main>
      <ModelHero
        model="911 Turbo S"
        tagline="Rear-engine icon"
        description="The ultimate synthesis of motorsport DNA and modern luxury. Every surface is sculpted to breathe, accelerate, and respond instantly."
        stats={stats}
      />
      <section className="section-padding">
        <div className="container-screen grid gap-12 lg:grid-cols-[1fr,1fr]">
          <SectionHeading
            eyebrow="Precision"
            title="A cockpit designed around the driver"
            description="Immersive lighting, tactile aluminum surfaces, and intelligent driver assistance create a focused and luxurious environment."
          />
          <ul className="grid gap-4 text-white/70 light:text-black/70">
            {features.map((feature) => (
              <li key={feature} className="glass-panel rounded-2xl p-6">
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
