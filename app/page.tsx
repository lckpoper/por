import Link from "next/link";
import { AnimatedText } from "../components/AnimatedText";
import { MagneticButton } from "../components/MagneticButton";
import { SectionHeading } from "../components/SectionHeading";

const highlights = [
  {
    title: "911 Legacy",
    description: "Rear-engine icon refined with modern aerodynamics and instant response.",
    href: "/911"
  },
  {
    title: "Taycan",
    description: "Pure electric performance engineered for relentless acceleration.",
    href: "/taycan"
  },
  {
    title: "Cayenne",
    description: "Luxury SUV with motorsport DNA and adaptive intelligence.",
    href: "/cayenne"
  }
];

const experiences = [
  {
    title: "Design DNA",
    detail: "Sculpted surfaces. Laser-cut precision. Timeless proportion."
  },
  {
    title: "Sound Architecture",
    detail: "Cinematic acoustic layers tuned for driver immersion."
  },
  {
    title: "Performance Craft",
    detail: "Torque vectoring. Active aerodynamics. Carbon ceramic poise."
  }
];

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      <section className="relative min-h-screen pt-40">
        <div className="absolute inset-0 bg-radial-lux opacity-70 light:bg-radial-silver" />
        <div className="noise-mask" />
        <div className="container-screen relative grid gap-16 lg:grid-cols-[1.2fr,0.8fr]">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.5em] text-white/60 light:text-black/60">
              Porsche flagship digital experience
            </p>
            <AnimatedText text="Cinematic performance engineered for the senses." className="mt-6 text-5xl font-display text-gradient md:text-7xl" />
            <p className="mt-6 text-lg text-white/70 light:text-black/70">
              A multi-layered journey through heritage, technology, and relentless speed. Designed with precision, built for
              acceleration, and crafted for those who demand luxury without compromise.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <MagneticButton as={Link} href="/performance">
                Explore performance
              </MagneticButton>
              <MagneticButton as={Link} href="/pricing" className="border-white/40 bg-transparent">
                Configure your Porsche
              </MagneticButton>
            </div>
            <div className="mt-12 flex flex-wrap gap-8 text-xs uppercase tracking-[0.4em] text-white/50 light:text-black/50">
              <span>Adaptive aerodynamics</span>
              <span>Motorsport heritage</span>
              <span>Precision engineering</span>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-10 right-0 h-[420px] w-[420px] rounded-full border border-white/20 opacity-40 light:border-black/20" />
            <div className="absolute top-20 right-20 h-[320px] w-[320px] rounded-full border border-white/10 opacity-40 light:border-black/10" />
            <div className="glass-panel relative mt-12 rounded-[32px] p-8">
              <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Flagship line</p>
              <p className="mt-6 text-3xl font-display text-white light:text-porsche-night">911 Turbo S Exclusive</p>
              <p className="mt-4 text-sm text-white/70 light:text-black/70">
                0-100 km/h in 2.7s · 650 PS · Active suspension · Ceramic braking
              </p>
              <div className="mt-10 space-y-4 text-sm text-white/60 light:text-black/60">
                <div className="flex items-center justify-between">
                  <span>Launch control</span>
                  <span>Ready</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Hybrid cooling</span>
                  <span>Optimized</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Digital cockpit</span>
                  <span>Immersive</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-screen">
          <SectionHeading
            eyebrow="Signature models"
            title="The icons. The electric future. The performance luxury SUV."
            description="Each model is curated with cinematic detail, adaptive motion, and micro-interactions that communicate precision and speed."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {highlights.map((model) => (
              <Link
                key={model.title}
                href={model.href}
                className="group glass-panel relative overflow-hidden rounded-3xl p-8 transition hover:-translate-y-2"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 transition group-hover:opacity-100" />
                <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Model</p>
                <h3 className="mt-4 text-2xl font-display text-white light:text-porsche-night">{model.title}</h3>
                <p className="mt-4 text-sm text-white/70 light:text-black/70">{model.description}</p>
                <span className="mt-8 inline-flex text-xs uppercase tracking-[0.4em] text-white/60 transition group-hover:text-white light:text-black/60">
                  Explore
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-screen grid gap-16 lg:grid-cols-[1fr,1fr]">
          <SectionHeading
            eyebrow="Cinematic engineering"
            title="Speed-driven motion system"
            description="Scroll-driven transitions, parallax depth, and kinetic typography create a continuous sense of acceleration across every section."
          />
          <div className="grid gap-6">
            {experiences.map((item) => (
              <div key={item.title} className="glass-panel rounded-3xl p-6">
                <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">{item.title}</p>
                <p className="mt-4 text-lg text-white/80 light:text-black/80">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-screen">
          <SectionHeading
            eyebrow="Immersive chapters"
            title="Every page moves with the speed of the brand"
            description="Seamless transitions and adaptive themes keep the experience continuous as you move between heritage, performance, and the configurator."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="glass-panel rounded-3xl p-8">
              <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Heritage</p>
              <p className="mt-6 text-2xl font-display text-white light:text-porsche-night">Interactive timeline with depth-scrolled milestones.</p>
              <MagneticButton as={Link} href="/history" className="mt-8">
                View history
              </MagneticButton>
            </div>
            <div className="glass-panel rounded-3xl p-8">
              <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Configurator</p>
              <p className="mt-6 text-2xl font-display text-white light:text-porsche-night">Precision pricing with live updates and curated packages.</p>
              <MagneticButton as={Link} href="/pricing" className="mt-8">
                Configure now
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
