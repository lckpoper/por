import { SectionHeading } from "../../components/SectionHeading";
import { MagneticButton } from "../../components/MagneticButton";

const experiences = [
  {
    title: "Digital atelier",
    detail: "Personal concierge with immersive previews and real-time configuration advice."
  },
  {
    title: "Private track day",
    detail: "Exclusive performance sessions guided by Porsche driving specialists."
  },
  {
    title: "Lifestyle integration",
    detail: "Curated experiences from design studios, art partners, and motorsport events."
  }
];

const programs = [
  {
    title: "Design studio",
    detail: "Access to Porsche Design Studio resources, bespoke materials, and limited-edition collaborations."
  },
  {
    title: "Heritage vault",
    detail: "Archive preview, heritage drives, and collector-level storytelling experiences."
  },
  {
    title: "Performance lab",
    detail: "Telemetry coaching, track analytics, and driving simulations for owners."
  }
];

export default function ExperiencePage() {
  return (
    <main>
      <section className="section-padding pt-40">
        <div className="container-screen grid gap-12 lg:grid-cols-[1fr,1fr]">
          <SectionHeading
            eyebrow="About / Experience"
            title="Luxury ownership beyond the drive"
            description="A holistic Porsche journey blending digital craftsmanship, bespoke support, and unforgettable experiences." 
          />
          <div className="glass-panel rounded-[32px] p-8">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Membership</p>
            <p className="mt-4 text-3xl font-display text-white light:text-porsche-night">Porsche Privé</p>
            <p className="mt-3 text-sm text-white/70 light:text-black/70">
              Tailored access to innovation showcases, design previews, and private events across global destinations.
            </p>
            <MagneticButton className="mt-8">Request invitation</MagneticButton>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-screen grid gap-6 md:grid-cols-3">
          {experiences.map((item) => (
            <div key={item.title} className="glass-panel rounded-[32px] p-6">
              <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">{item.title}</p>
              <p className="mt-4 text-lg text-white/80 light:text-black/80">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding">
        <div className="container-screen grid gap-6 md:grid-cols-3">
          {programs.map((item) => (
            <div key={item.title} className="glass-panel rounded-[32px] p-6">
              <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">{item.title}</p>
              <p className="mt-4 text-lg text-white/80 light:text-black/80">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
