import { ModelHero } from '../../../components/ModelHero';
import { SectionIntro } from '../../../components/SectionIntro';

export default function ModelTaycanPage() {
  return (
    <div className="bg-black">
      <ModelHero
        name="Taycan"
        tagline="Turbo"
        description="Electric acceleration without compromise. Instant torque, controlled poise, and a silhouette carved by airflow."
        stats={[
          { label: 'Power', value: '670hp' },
          { label: '0-100', value: '2.8s' },
          { label: 'Range', value: '514km' }
        ]}
      />
      <section className="px-6 py-20">
        <div className="mx-auto grid w-full max-w-6xl gap-12 md:grid-cols-2">
          <SectionIntro
            label="Electric mastery"
            title={
              <>
                Voltage-driven <span className="text-ember">performance art</span>
              </>
            }
            description="An 800V system, two-speed transmission, and intelligent thermal control keep the Taycan relentlessly fast."
          />
          <div className="glass-panel rounded-3xl p-8">
            <div className="text-xs uppercase tracking-[0.4em] text-white/60">Charging rhythm</div>
            <p className="mt-4 text-sm text-white/70">
              Rapid charging orchestrated by a predictive energy manager.
            </p>
            <div className="mt-6 h-44 rounded-2xl bg-gradient-to-br from-ember/30 via-white/10 to-transparent" />
          </div>
        </div>
      </section>
      <section className="bg-black/60 px-6 py-20">
        <div className="mx-auto grid w-full max-w-6xl gap-8 md:grid-cols-3">
          {[
            {
              title: 'Torque Vectoring',
              description: 'Dual motors orchestrate traction with millisecond precision.'
            },
            {
              title: 'Regenerative Braking',
              description: 'Energy recapture layered into the driving rhythm.'
            },
            {
              title: 'Sound Design',
              description: 'A bespoke electric soundtrack tuned for emotional feedback.'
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
