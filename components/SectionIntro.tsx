import { ReactNode } from 'react';

interface SectionIntroProps {
  label: string;
  title: ReactNode;
  description: string;
}

export function SectionIntro({ label, title, description }: SectionIntroProps) {
  return (
    <div className="max-w-2xl">
      <div className="text-xs uppercase tracking-[0.5em] text-white/50">{label}</div>
      <h2 className="mt-4 text-3xl font-semibold uppercase tracking-[0.2em] text-white md:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-sm leading-relaxed text-white/70 md:text-base">{description}</p>
    </div>
  );
}
