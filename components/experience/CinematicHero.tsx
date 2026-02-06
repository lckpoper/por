"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatedText } from "../AnimatedText";
import { MagneticButton } from "../MagneticButton";

const heroStats = [
  { label: "Telemetry", value: "0.002s" },
  { label: "Adaptive aero", value: "Active" },
  { label: "Dynamic modes", value: "7" }
];

export function CinematicHero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!heroRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-orbit",
        { scale: 0.8, opacity: 0, rotate: -20 },
        {
          scale: 1,
          opacity: 1,
          rotate: 0,
          duration: 1.4,
          ease: "power4.out"
        }
      );

      gsap.fromTo(
        ".hero-hud",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.2,
          ease: "power3.out",
          stagger: 0.1
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen overflow-hidden pt-36">
      <div className="absolute inset-0 bg-radial-lux opacity-90 light:bg-radial-silver" />
      <div className="noise-mask" />
      <div className="absolute inset-0 speed-lines opacity-40" />
      <div className="absolute inset-0 cockpit-grid" />
      <div className="container-screen relative grid gap-16 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.6em] text-white/60 light:text-black/60">Porsche Digital Flagship</p>
          <AnimatedText
            text="Cinematic driving intelligence, engineered as a digital performance platform."
            className="mt-6 text-5xl font-display text-gradient md:text-7xl"
          />
          <p className="mt-6 text-lg text-white/70 light:text-black/70">
            Immerse yourself in a multi-layered Porsche cockpit: driving simulator, luxury showroom, and configurator fusion. This is a
            high-density environment of speed, data, and cinematic control.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <MagneticButton as={Link} href="/models">
              Explore models
            </MagneticButton>
            <MagneticButton as={Link} href="/configurator" className="border-white/40 bg-transparent">
              Configure now
            </MagneticButton>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {heroStats.map((stat) => (
              <div key={stat.label} className="hero-hud hud-panel">
                <p className="text-[10px] uppercase tracking-[0.4em] text-white/60 light:text-black/60">{stat.label}</p>
                <p className="mt-2 text-xl font-display text-white light:text-porsche-night">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="hero-orbit absolute -top-8 right-6 h-[420px] w-[420px] rounded-full border border-white/20 opacity-50 light:border-black/20" />
          <div className="hero-orbit absolute top-16 right-20 h-[320px] w-[320px] rounded-full border border-white/10 opacity-40 light:border-black/10" />
          <div className="hero-orbit absolute top-44 right-32 h-[220px] w-[220px] rounded-full border border-white/10 opacity-30 light:border-black/10" />
          <div className="relative mt-12 rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl light:border-black/10 light:bg-white/70">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Drive sequence</p>
            <p className="mt-6 text-3xl font-display text-white light:text-porsche-night">Adaptive velocity corridor</p>
            <p className="mt-4 text-sm text-white/70 light:text-black/70">
              Multi-axis parallax, light sculpting, and data overlays simulate the feel of high-speed Porsche dynamics.
            </p>
            <div className="mt-8 grid gap-4">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/50 light:text-black/50">
                <span>Motion depth</span>
                <span>0.78x</span>
              </div>
              <div className="h-1 w-full rounded-full bg-white/10 light:bg-black/10">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-porsche-red via-white to-transparent light:from-porsche-red" />
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="hud-panel">
                <p className="text-[10px] uppercase tracking-[0.4em] text-white/50 light:text-black/50">Front axle</p>
                <p className="mt-2 text-lg font-display text-white light:text-porsche-night">Adaptive</p>
              </div>
              <div className="hud-panel">
                <p className="text-[10px] uppercase tracking-[0.4em] text-white/50 light:text-black/50">Rear axle</p>
                <p className="mt-2 text-lg font-display text-white light:text-porsche-night">Torque bias</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
