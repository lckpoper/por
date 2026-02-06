import { SectionHeading } from "../../components/SectionHeading";

const pillars = [
  {
    title: "Active aerodynamics",
    detail: "Dynamic splitters, adaptive wings, and airflow channels tune drag in real time.",
    stats: ["-18% drag", "+25% downforce"]
  },
  {
    title: "Chassis intelligence",
    detail: "Predictive damping with torque vectoring for track-ready stability.",
    stats: ["PTV+", "PDCC Sport"]
  },
  {
    title: "Power management",
    detail: "Hybrid and electric energy strategies built on motorsport learnings.",
    stats: ["800V", "Overboost"]
  }
];

const metrics = [
  { label: "Telemetry latency", value: "<10ms" },
  { label: "Brake response", value: "0.2s" },
  { label: "Drag coefficient", value: "0.28" },
  { label: "Downforce", value: "+25%" }
];

export default function PerformancePage() {
  return (
    <main>
      <section className="section-padding pt-40">
        <div className="container-screen grid gap-12 lg:grid-cols-[1fr,1fr]">
          <SectionHeading
            eyebrow="Performance & technology"
            title="Engineering precision at cinematic speed"
            description="From aerodynamics to electric torque management, each system is calibrated for instantaneous response and luxury comfort." 
          />
          <div className="grid gap-6">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="glass-panel rounded-[32px] p-6">
                <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">{pillar.title}</p>
                <p className="mt-4 text-lg text-white/80 light:text-black/80">{pillar.detail}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {pillar.stats.map((stat) => (
                    <span
                      key={stat}
                      className="rounded-full border border-white/20 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-white/70 light:border-black/20 light:text-black/70"
                    >
                      {stat}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-screen">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="glass-panel rounded-[32px] p-6 text-center">
                <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">{metric.label}</p>
                <p className="mt-4 text-3xl font-display text-white light:text-porsche-night">{metric.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
