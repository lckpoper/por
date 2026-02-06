import { SectionIntro } from '../../components/SectionIntro';
import { ScrollSequence } from '../../components/ScrollSequence';

const systems = [
  {
    title: 'Active Aerodynamics',
    description: 'Adaptive spoilers and venting increase downforce without sacrificing efficiency.'
  },
  {
    title: 'Hybrid Intelligence',
    description: 'Performance analytics optimize torque delivery with predictive response.'
  },
  {
    title: 'Ceramic Braking',
    description: 'Lightweight, fade-resistant stopping power engineered for repeated peak runs.'
  }
];

export default function PerformancePage() {
  return (
    <div className="bg-black">
      <section className="px-6 py-20">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
          <SectionIntro
            label="Performance & Technology"
            title={
              <>
                Precision systems, <span className="text-ember">orchestrated</span>
              </>
            }
            description="A symphony of sensors, airflow, and power distribution aligned for relentless acceleration."
          />
          <div className="grid gap-6 md:grid-cols-[1.3fr_0.7fr]">
            <div className="glass-panel rounded-3xl p-8">
              <div className="text-xs uppercase tracking-[0.4em] text-white/60">Performance core</div>
              <p className="mt-4 text-sm text-white/70">
                Thermal management, torque vectoring, and suspension intelligence translate driver intent into
                measured output.
              </p>
              <div className="mt-6 h-44 rounded-2xl bg-gradient-to-br from-ember/30 via-white/10 to-transparent" />
            </div>
            <div className="gradient-ring rounded-3xl bg-white/5 p-8">
              <div className="text-xs uppercase tracking-[0.4em] text-white/60">Mode selector</div>
              <ul className="mt-4 space-y-3 text-sm uppercase tracking-[0.3em] text-white/70">
                <li>Normal — Balanced precision</li>
                <li>Sport — Sharpened response</li>
                <li>Sport Plus — Track calibration</li>
                <li>Individual — Custom programming</li>
              </ul>
            </div>
          </div>
          <ScrollSequence items={systems} />
        </div>
      </section>
    </div>
  );
}
