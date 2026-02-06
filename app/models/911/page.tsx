import { ModelHero } from '../../../components/ModelHero';
import { SectionIntro } from '../../../components/SectionIntro';

export default function Model911Page() {
  return (
    <div className="bg-black">
      <ModelHero
        name="911"
        tagline="Carrera S"
        description="An icon reimagined with sharper aerodynamics, rear-axle agility, and a cockpit that feels engineered around your pulse."
        stats={[
          { label: 'Power', value: '443hp' },
          { label: '0-100', value: '3.5s' },
          { label: 'Top speed', value: '308km/h' }
        ]}
      />
      <section className="px-6 py-20">
        <div className="mx-auto grid w-full max-w-6xl gap-12 md:grid-cols-2">
          <SectionIntro
            label="Signature design"
            title={
              <>
                Classic DNA, <span className="text-ember">precision sculpted</span>
              </>
            }
            description="A wide stance, active aero, and unmistakable rear light blade unify heritage with modern performance."
          />
          <div className="glass-panel rounded-3xl p-8">
            <div className="text-xs uppercase tracking-[0.4em] text-white/60">Design focus</div>
            <p className="mt-4 text-sm text-white/70">
              Streamlined intakes and adaptive surfaces adjust flow and balance as velocity climbs.
            </p>
            <div className="mt-6 h-44 rounded-2xl bg-gradient-to-br from-white/10 via-ember/20 to-transparent" />
          </div>
        </div>
      </section>
      <section className="bg-black/60 px-6 py-20">
        <div className="mx-auto grid w-full max-w-6xl gap-8 md:grid-cols-3">
          {[
            {
              title: 'Rear-Axle Steering',
              description: 'Tightens the wheelbase for agility or stretches it for stability at speed.'
            },
            {
              title: 'Sport Chrono',
              description: 'Launch control and mode selector deliver track-level response.'
            },
            {
              title: 'Driver Focus',
              description: 'A curved display and tactile controls keep you in command.'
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
