"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "../SectionHeading";

const lighting = [
  { label: "Front light", value: "Matrix LED" },
  { label: "Rear light", value: "Continuous strip" },
  { label: "Ambient", value: "64-color" }
];

export function CarRevealStage() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".reveal-layer",
        { x: -80, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%"
          }
        }
      );

      gsap.to(".reveal-glow", {
        opacity: 1,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%"
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/80 light:via-white/40 light:to-white/80" />
      <div className="container-screen grid gap-12 lg:grid-cols-[0.9fr,1.1fr]">
        <div className="relative">
          <div className="reveal-glow absolute -left-10 top-20 h-72 w-72 rounded-full bg-porsche-red/30 blur-3xl opacity-0" />
          <div className="reveal-layer relative rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-2xl light:border-black/10 light:bg-white/70">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Cinematic reveal</p>
            <p className="mt-4 text-3xl font-display text-white light:text-porsche-night">Light-driven sculpting</p>
            <p className="mt-3 text-sm text-white/70 light:text-black/70">
              Layered lighting fields simulate curvature, reflections, and aerodynamic volume without a 3D engine.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {lighting.map((item) => (
                <div key={item.label} className="hud-panel">
                  <p className="text-[10px] uppercase tracking-[0.4em] text-white/60 light:text-black/60">{item.label}</p>
                  <p className="mt-2 text-lg font-display text-white light:text-porsche-night">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="relative grid gap-6">
          <SectionHeading
            eyebrow="Pseudo 3D layered visuals"
            title="Cinematic car reveal"
            description="A multi-layered silhouette system uses lighting transitions, parallax depth, and data overlays to unveil the Porsche form."
          />
          <div className="relative mt-6">
            <div className="reveal-layer absolute -right-10 top-6 h-56 w-80 rounded-[48px] border border-white/15 bg-white/5 backdrop-blur-xl light:border-black/10 light:bg-white/60" />
            <div className="reveal-layer relative h-64 rounded-[48px] border border-white/10 bg-[linear-gradient(120deg,rgba(255,255,255,0.05),rgba(213,0,28,0.3),rgba(255,255,255,0.05))] backdrop-blur-xl light:border-black/10 light:bg-[linear-gradient(120deg,rgba(0,0,0,0.05),rgba(213,0,28,0.2),rgba(0,0,0,0.05))]">
              <div className="absolute inset-6 rounded-[40px] border border-white/20 light:border-black/20" />
              <div className="absolute inset-y-10 left-10 w-32 rounded-full bg-white/10 blur-2xl light:bg-black/10" />
              <div className="absolute inset-y-20 right-16 w-24 rounded-full bg-porsche-red/30 blur-2xl" />
              <div className="absolute bottom-6 right-10 h-12 w-24 rounded-full bg-white/20 blur-xl" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="hud-panel">
              <p className="text-[10px] uppercase tracking-[0.4em] text-white/60 light:text-black/60">Surface tension</p>
              <p className="mt-2 text-xl font-display text-white light:text-porsche-night">Dynamic highlights</p>
            </div>
            <div className="hud-panel">
              <p className="text-[10px] uppercase tracking-[0.4em] text-white/60 light:text-black/60">Aero profile</p>
              <p className="mt-2 text-xl font-display text-white light:text-porsche-night">Low drag sculpt</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
