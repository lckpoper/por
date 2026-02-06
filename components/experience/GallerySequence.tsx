"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "../SectionHeading";

const gallery = [
  {
    title: "Precision cockpit",
    detail: "Driver-first interface with layered telemetry and tactile control.",
    tone: "Midnight carbon"
  },
  {
    title: "Aero surfaces",
    detail: "Sculpted bodywork tuned for speed-driven airflow and stability.",
    tone: "Ceramic silver"
  },
  {
    title: "Lighting architecture",
    detail: "Adaptive LED signature with cinematic depth and performance cues.",
    tone: "Crimson highlight"
  }
];

export function GallerySequence() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gallery-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%"
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding">
      <div className="container-screen grid gap-12 lg:grid-cols-[1.1fr,0.9fr]">
        <SectionHeading
          eyebrow="Interactive gallery"
          title="Layered Porsche storytelling"
          description="An immersive gallery uses dynamic overlays, data callouts, and tactile cards to reveal brand detail." 
        />
        <div className="grid gap-4">
          {gallery.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActive(index)}
              className={`gallery-card rounded-[28px] border p-6 text-left transition ${
                active === index
                  ? "border-white/40 bg-white/10 light:border-black/40 light:bg-black/10"
                  : "border-white/10 bg-white/5 light:border-black/10 light:bg-white/70"
              }`}
            >
              <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">{item.title}</p>
              <p className="mt-3 text-sm text-white/70 light:text-black/70">{item.detail}</p>
              <span className="mt-4 inline-flex text-[11px] uppercase tracking-[0.3em] text-white/50 light:text-black/50">{item.tone}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="container-screen mt-12">
        <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl light:border-black/10 light:bg-white/70">
          <div className="absolute inset-0 grid-lines opacity-30" />
          <div className="relative grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Selected chapter</p>
              <p className="mt-4 text-3xl font-display text-white light:text-porsche-night">{gallery[active].title}</p>
              <p className="mt-3 text-sm text-white/70 light:text-black/70">{gallery[active].detail}</p>
            </div>
            <div className="grid gap-3">
              <div className="hud-panel">
                <p className="text-[10px] uppercase tracking-[0.4em] text-white/60 light:text-black/60">Lighting</p>
                <p className="mt-2 text-lg font-display text-white light:text-porsche-night">{gallery[active].tone}</p>
              </div>
              <div className="hud-panel">
                <p className="text-[10px] uppercase tracking-[0.4em] text-white/60 light:text-black/60">Interaction depth</p>
                <p className="mt-2 text-lg font-display text-white light:text-porsche-night">Multi-layer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
