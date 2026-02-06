import { AnimatedText } from "./AnimatedText";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs uppercase tracking-[0.5em] text-white/60 light:text-black/60">{eyebrow}</p>
      <AnimatedText text={title} className="mt-6 text-4xl font-display text-gradient md:text-5xl" />
      <p className="mt-4 text-lg text-white/70 light:text-black/70">{description}</p>
    </div>
  );
}
