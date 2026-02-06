import { SectionHeading } from "../../components/SectionHeading";

const milestones = [
  { year: "1948", title: "356 Roadster", detail: "The first Porsche carries lightweight engineering and race heritage." },
  { year: "1964", title: "911 Debut", detail: "An icon born, rear-engine balance redefined." },
  { year: "1974", title: "Turbo Era", detail: "Turbocharging brings world-class acceleration to the road." },
  { year: "2002", title: "Cayenne", detail: "Performance SUV segment rewritten with motorsport DNA." },
  { year: "2019", title: "Taycan", detail: "Electric performance enters the Porsche lineage." }
];

export default function HistoryPage() {
  return (
    <main>
      <section className="section-padding pt-40">
        <div className="container-screen">
          <SectionHeading
            eyebrow="Brand heritage"
            title="A timeline of relentless innovation"
            description="Scroll through pivotal moments in Porsche history with cinematic depth and precision." 
          />
          <div className="mt-16 space-y-10">
            {milestones.map((item, index) => (
              <div key={item.year} className="glass-panel relative overflow-hidden rounded-3xl p-8">
                <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-white/10 to-transparent opacity-60" />
                <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">
                  Chapter {index + 1}
                </p>
                <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <p className="text-4xl font-display text-white light:text-porsche-night">{item.year}</p>
                  <div className="max-w-xl">
                    <p className="text-xl font-display text-white light:text-porsche-night">{item.title}</p>
                    <p className="mt-2 text-sm text-white/70 light:text-black/70">{item.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
