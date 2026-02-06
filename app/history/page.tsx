import { SectionIntro } from '../../components/SectionIntro';

const milestones = [
  {
    year: '1948',
    title: '356 Roadster',
    detail: 'The first Porsche sports car shapes the design language.'
  },
  {
    year: '1963',
    title: '901 / 911',
    detail: 'A timeless silhouette is born, defining the brand for decades.'
  },
  {
    year: '1974',
    title: 'Turbo Era',
    detail: 'Motorsport technology transitions to the road.'
  },
  {
    year: '2019',
    title: 'Taycan',
    detail: 'Electric performance enters the flagship portfolio.'
  },
  {
    year: 'Today',
    title: 'Digital Atelier',
    detail: 'Immersive experiences connect heritage with future innovation.'
  }
];

export default function HistoryPage() {
  return (
    <div className="bg-black">
      <section className="px-6 py-20">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
          <SectionIntro
            label="Heritage"
            title={
              <>
                A timeline of <span className="text-ember">iconic momentum</span>
              </>
            }
            description="Explore the milestones that shaped Porsche into an engineering icon, told through immersive highlights."
          />
          <div className="grid gap-6">
            {milestones.map((item) => (
              <div key={item.year} className="glass-panel rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="text-2xl font-semibold text-white">{item.year}</div>
                  <div className="text-xs uppercase tracking-[0.4em] text-white/60">{item.title}</div>
                </div>
                <p className="mt-4 text-sm text-white/70">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
