import { ModelHero } from '../../../components/ModelHero';
import { SectionIntro } from '../../../components/SectionIntro';

export default function ModelCayennePage() {
  return (
    <div className="bg-black">
      <ModelHero
        name="Cayenne"
        tagline="S"
        description="Luxury performance utility with commanding stance, adaptive chassis technology, and refined comfort."
        stats={[
          { label: 'Power', value: '468hp' },
          { label: '0-100', value: '4.7s' },
          { label: 'Torque', value: '600Nm' }
        ]}
      />
      <section className="px-6 py-20">
        <div className="mx-auto grid w-full max-w-6xl gap-12 md:grid-cols-2">
          <SectionIntro
            label="Adaptive luxury"
            title={
              <>
                Performance <span className="text-ember">with versatility</span>
              </>
            }
            description="Three-chamber air suspension and active chassis systems deliver composure from boulevard to mountain pass."
          />
          <div className="glass-panel rounded-3xl p-8">
            <div className="text-xs uppercase tracking-[0.4em] text-white/60">Interior craft</div>
            <p className="mt-4 text-sm text-white/70">
              A panoramic cockpit with tactile controls and engineered serenity.
            </p>
            <div className="mt-6 h-44 rounded-2xl bg-gradient-to-br from-white/10 via-ember/20 to-transparent" />
          </div>
        </div>
      </section>
      <section className="bg-black/60 px-6 py-20">
        <div className="mx-auto grid w-full max-w-6xl gap-8 md:grid-cols-3">
          {[
            {
              title: 'Active Ride',
              description: 'Real-time suspension calibration maintains balance across surfaces.'
            },
            {
              title: 'Digital Co-Pilot',
              description: 'Driver assistance blends with intuitive cockpit command.'
            },
            {
              title: 'Cargo Precision',
              description: 'Reconfigurable luxury with performance-tuned proportions.'
            }
          ].map((item) => (
            <div key={item.title} className="gradient-ring rounded-2xl bg-white/5 p-6">
              <h3 className="text-lg uppercase tracking-[0.2em] text-white">{item.title}</h3>
              <p className="mt-3 text-sm text-white/70">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
