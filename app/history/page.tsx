import { SectionHeading } from "../../components/SectionHeading";

const milestones = [
  {
    year: "1948",
    title: "356 Roadster",
    detail: "The first Porsche carries lightweight engineering and race heritage.",
    location: "Gmünd"
  },
  {
    year: "1964",
    title: "911 Debut",
    detail: "An icon born, rear-engine balance redefined.",
    location: "Frankfurt"
  },
  {
    year: "1974",
    title: "Turbo Era",
    detail: "Turbocharging brings world-class acceleration to the road.",
    location: "Paris"
  },
  {
    year: "2002",
    title: "Cayenne",
    detail: "Performance SUV segment rewritten with motorsport DNA.",
    location: "Detroit"
  },
  {
    year: "2019",
    title: "Taycan",
    detail: "Electric performance enters the Porsche lineage.",
    location: "Munich"
  }
];

export default function HistoryPage() {
  return (
    <main>
      <section className="section-padding pt-40">
        <div className="container-screen">
          <SectionHeading
            eyebrow="Brand heritage"
            title="A cinematic timeline of Porsche innovation"
            description="Track pivotal milestones with layered data panels, motion cues, and heritage storytelling." 
          />
          <div className="mt-16 space-y-10">
            {milestones.map((item, index) => (
              <div key={item.year} className="glass-panel relative overflow-hidden rounded-[32px] p-8">
                <div className="absolute inset-0 grid-lines opacity-20" />
                <div className="relative grid gap-6 md:grid-cols-[auto,1fr] md:items-center">
                  <div className="text-center md:text-left">
                    <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Chapter {index + 1}</p>
                    <p className="mt-3 text-4xl font-display text-white light:text-porsche-night">{item.year}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.3em] text-white/50 light:text-black/50">{item.location}</p>
                  </div>
                  <div>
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
