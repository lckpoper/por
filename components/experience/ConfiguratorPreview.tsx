"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "../SectionHeading";

const trims = [
  { name: "Sport Design", price: 12800 },
  { name: "Track Precision", price: 18200 },
  { name: "Heritage Studio", price: 15400 }
];

const interiors = [
  { name: "Leather Carbon", price: 6400 },
  { name: "Race-Tex", price: 4200 },
  { name: "Club Sport", price: 7800 }
];

export function ConfiguratorPreview() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [trim, setTrim] = useState(trims[0]);
  const [interior, setInterior] = useState(interiors[1]);

  const basePrice = 165000;
  const total = basePrice + trim.price + interior.price;

  useLayoutEffect(() => {
    if (!sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".config-panel",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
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
    <section ref={sectionRef} className="section-padding">
      <div className="container-screen grid gap-12 lg:grid-cols-[1fr,1fr]">
        <SectionHeading
          eyebrow="Configurator lab"
          title="Precision configuration preview"
          description="A layered configurator interface merges live pricing, curated trims, and material intelligence." 
        />
        <div className="grid gap-6">
          <div className="config-panel glass-panel rounded-[32px] p-8">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Performance package</p>
            <div className="mt-4 grid gap-3">
              {trims.map((option) => (
                <button
                  key={option.name}
                  type="button"
                  onClick={() => setTrim(option)}
                  className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${
                    trim.name === option.name
                      ? "border-white/40 bg-white/10 text-white light:border-black/40 light:bg-black/10 light:text-black"
                      : "border-white/10 text-white/70 light:border-black/10 light:text-black/70"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg">{option.name}</span>
                    <span className="text-xs uppercase tracking-[0.3em]">+${option.price}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
          <div className="config-panel glass-panel rounded-[32px] p-8">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Interior system</p>
            <div className="mt-4 grid gap-3">
              {interiors.map((option) => (
                <button
                  key={option.name}
                  type="button"
                  onClick={() => setInterior(option)}
                  className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${
                    interior.name === option.name
                      ? "border-white/40 bg-white/10 text-white light:border-black/40 light:bg-black/10 light:text-black"
                      : "border-white/10 text-white/70 light:border-black/10 light:text-black/70"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg">{option.name}</span>
                    <span className="text-xs uppercase tracking-[0.3em]">+${option.price}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
          <div className="config-panel glass-panel rounded-[32px] p-8">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Estimated investment</p>
            <p className="mt-4 text-4xl font-display text-white light:text-porsche-night">${total.toLocaleString()}</p>
            <p className="mt-2 text-sm text-white/70 light:text-black/70">Includes bespoke trim, performance calibration, and delivery.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
