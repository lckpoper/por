import { SectionIntro } from '../../components/SectionIntro';
import { MagneticButton } from '../../components/MagneticButton';

const experiences = [
  {
    title: 'Porsche Experience Center',
    description: 'Track-guided sessions in bespoke performance settings.'
  },
  {
    title: 'Design Studio',
    description: 'Material palettes, trims, and artisan details curated with experts.'
  },
  {
    title: 'Delivery Ritual',
    description: 'A ceremonial handover crafted to your personal narrative.'
  }
];

export default function ExperiencePage() {
  return (
    <div className="bg-black">
      <section className="px-6 py-20">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
          <SectionIntro
            label="Brand experience"
            title={
              <>
                Designed for <span className="text-ember">immersive ownership</span>
              </>
            }
            description="Beyond the drive, Porsche elevates every touchpoint through curated experiences and luxury service."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {experiences.map((experience) => (
              <div key={experience.title} className="gradient-ring rounded-2xl bg-white/5 p-6">
                <h3 className="text-lg uppercase tracking-[0.2em] text-white">{experience.title}</h3>
                <p className="mt-3 text-sm text-white/70">{experience.description}</p>
              </div>
            ))}
          </div>
          <div className="glass-panel rounded-3xl p-8">
            <div className="text-xs uppercase tracking-[0.4em] text-white/60">Concierge</div>
            <p className="mt-4 text-sm text-white/70">
              Dedicated consultants orchestrate bespoke journeys, from tailoring to delivery and ownership care.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <MagneticButton href="/history">Explore heritage</MagneticButton>
              <MagneticButton
                href="/pricing"
                className="gradient-ring relative inline-flex items-center gap-3 rounded-full px-6 py-3 text-xs uppercase tracking-[0.35em] text-white"
              >
                Configure now
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
