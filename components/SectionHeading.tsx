import clsx from "clsx";
import { AnimatedText } from "./AnimatedText";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}

export function SectionHeading({ eyebrow, title, description, align = "left" }: SectionHeadingProps) {
  return (
    <div className={clsx("max-w-4xl", align === "center" && "text-center mx-auto")}> 
      <p className="text-xs uppercase tracking-[0.55em] text-white/60 light:text-black/60">{eyebrow}</p>
      <AnimatedText text={title} className="mt-6 text-4xl font-display text-gradient md:text-5xl" />
      <p className="mt-4 text-lg text-white/70 light:text-black/70">{description}</p>
    </div>
  );
}
