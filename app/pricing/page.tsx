import { SectionIntro } from '../../components/SectionIntro';
import { MagneticButton } from '../../components/MagneticButton';

const trims = [
  {
    name: '911 Carrera S',
    price: '$138,700',
    detail: 'Rear-engine balance with adaptive dynamics.'
  },
  {
    name: 'Taycan Turbo',
    price: '$174,900',
    detail: 'Electric acceleration and precision torque.'
  },
  {
    name: 'Cayenne S',
    price: '$92,700',
    detail: 'Luxury performance SUV with adaptive chassis.'
  }
];

export default function PricingPage() {
  return (
    <div className="bg-black">
      <section className="px-6 py-20">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
          <SectionIntro
            label="Configurator"
            title={
              <>
                Curate your <span className="text-ember">performance signature</span>
              </>
            }
            description="Tailor materials, drive modes, and aerodynamic packages through a cinematic configurator experience."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {trims.map((trim) => (
              <div key={trim.name} className="glass-panel rounded-2xl p-6">
                <div className="text-xs uppercase tracking-[0.4em] text-white/60">Model</div>
                <h3 className="mt-3 text-xl font-semibold text-white">{trim.name}</h3>
                <p className="mt-2 text-sm text-white/70">{trim.detail}</p>
                <div className="mt-6 text-2xl font-semibold text-white">{trim.price}</div>
                <div className="mt-6">
                  <MagneticButton href="/experience">Begin build</MagneticButton>
                </div>
              </div>
            ))}
          </div>
          <div className="gradient-ring rounded-3xl bg-white/5 p-8">
            <div className="text-xs uppercase tracking-[0.4em] text-white/60">Configurator flow</div>
            <div className="mt-6 grid gap-4 md:grid-cols-4">
              {['Model', 'Exterior', 'Interior', 'Performance', 'Summary'].map((step, index) => (
                <div key={step} className="rounded-2xl border border-white/10 bg-black/40 p-4">
                  <div className="text-xs uppercase tracking-[0.35em] text-white/60">Step {index + 1}</div>
                  <div className="mt-3 text-sm uppercase tracking-[0.3em] text-white">{step}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
