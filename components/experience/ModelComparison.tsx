"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { modelLineup } from "../../data/models";
import { SectionHeading } from "../SectionHeading";

export function ModelComparison() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(modelLineup[0].slug);

  const activeModel = modelLineup.find((model) => model.slug === selected) ?? modelLineup[0];

  useLayoutEffect(() => {
    if (!sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".compare-card",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%"
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding relative">
      <div className="absolute inset-0 cockpit-grid opacity-30" />
      <div className="container-screen">
        <SectionHeading
          eyebrow="Model comparison"
          title="Performance profiles side by side"
          description="Compare Porsche flagship performance metrics and dynamically highlight the selected model architecture." 
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
          <div className="grid gap-4">
            {modelLineup.map((model) => (
              <button
                key={model.slug}
                type="button"
                onClick={() => setSelected(model.slug)}
                className={`compare-card rounded-[28px] border p-6 text-left transition ${
                  selected === model.slug
                    ? "border-white/40 bg-white/10 light:border-black/40 light:bg-black/10"
                    : "border-white/10 bg-white/5 light:border-black/10 light:bg-white/60"
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="text-lg font-display text-white light:text-porsche-night">{model.name}</p>
                  <span className="text-[11px] uppercase tracking-[0.3em] text-white/50 light:text-black/50">{model.category}</span>
                </div>
                <p className="mt-3 text-sm text-white/70 light:text-black/70">{model.highlight}</p>
              </button>
            ))}
          </div>
          <div className="compare-card glass-panel rounded-[32px] p-8">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Selected profile</p>
            <p className="mt-4 text-3xl font-display text-white light:text-porsche-night">{activeModel.name}</p>
            <p className="mt-3 text-sm text-white/70 light:text-black/70">{activeModel.description}</p>
            <div className="mt-6 space-y-3">
              {activeModel.metrics.map((metric) => (
                <div key={metric.label} className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/60 light:text-black/60">
                  <span>{metric.label}</span>
                  <span className="text-white light:text-porsche-night">{metric.value}</span>
                </div>
              ))}
            </div>
            <Link
              href={`/models/${activeModel.slug}`}
              className="mt-8 inline-flex rounded-full border border-white/30 px-4 py-2 text-[11px] uppercase tracking-[0.35em] text-white/80 transition hover:border-white/60 hover:bg-white/10 light:border-black/30 light:text-black/70 light:hover:border-black/60 light:hover:bg-black/5"
            >
              Open model dossier
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
