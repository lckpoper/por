"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "../SectionHeading";

const driveModes = [
  { label: "Normal", response: "Balanced response" },
  { label: "Sport", response: "Aggressive throttle" },
  { label: "Sport Plus", response: "Track readiness" },
  { label: "Wet", response: "Adaptive grip" }
];

const telemetry = [
  { label: "Lateral G", min: 0.82, max: 1.48 },
  { label: "Brake pressure", min: 62, max: 94 },
  { label: "Steering angle", min: 18, max: 32 }
];

export function DriveSimulator() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [speed, setSpeed] = useState(62);
  const [modeIndex, setModeIndex] = useState(1);

  const currentMode = driveModes[modeIndex];

  const calculatedTelemetry = useMemo(
    () =>
      telemetry.map((item) => ({
        label: item.label,
        value: (item.min + (item.max - item.min) * (speed / 100)).toFixed(2)
      })),
    [speed]
  );

  useLayoutEffect(() => {
    if (!sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".sim-track",
        { opacity: 0.2, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%"
          }
        }
      );
      gsap.to(".speed-bar", {
        backgroundPosition: "200% center",
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%"
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding relative">
      <div className="absolute inset-0 cockpit-grid opacity-30" />
      <div className="container-screen grid gap-12 lg:grid-cols-[1.1fr,0.9fr]">
        <SectionHeading
          eyebrow="Driving simulator"
          title="Interactive motion cockpit"
          description="Real-time speed modulation, adaptive telemetry, and cinematic motion cues simulate Porsche track behaviour."
        />
        <div className="glass-panel relative overflow-hidden rounded-[32px] p-8">
          <div className="absolute inset-0 speed-lines opacity-20" />
          <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Speed control</p>
          <div className="mt-6 flex items-center justify-between">
            <p className="text-4xl font-display text-white light:text-porsche-night">{speed} km/h</p>
            <div className="rounded-full border border-white/20 px-4 py-2 text-[11px] uppercase tracking-[0.3em] text-white/70 light:border-black/20 light:text-black/70">
              {currentMode.label}
            </div>
          </div>
          <input
            className="mt-6 w-full cursor-pointer appearance-none rounded-full bg-white/10 p-1 accent-porsche-red"
            type="range"
            min={40}
            max={100}
            value={speed}
            onChange={(event) => setSpeed(Number(event.target.value))}
          />
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {driveModes.map((mode, index) => (
              <button
                key={mode.label}
                type="button"
                onClick={() => setModeIndex(index)}
                className={`rounded-2xl border px-4 py-3 text-left text-xs uppercase tracking-[0.3em] transition ${
                  index === modeIndex
                    ? "border-white/40 bg-white/10 text-white light:border-black/40 light:bg-black/10 light:text-black"
                    : "border-white/10 text-white/60 light:border-black/10 light:text-black/60"
                }`}
              >
                <span className="block text-sm font-display normal-case tracking-normal">{mode.label}</span>
                <span className="mt-2 block text-[11px] uppercase tracking-[0.3em]">{mode.response}</span>
              </button>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {calculatedTelemetry.map((item) => (
              <div key={item.label} className="hud-panel">
                <p className="text-[10px] uppercase tracking-[0.4em] text-white/60 light:text-black/60">{item.label}</p>
                <p className="mt-2 text-xl font-display text-white light:text-porsche-night">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="speed-bar mt-8 h-2 w-full rounded-full bg-[linear-gradient(90deg,rgba(213,0,28,0.2),rgba(255,255,255,0.7),rgba(213,0,28,0.2))] bg-[length:200%_100%]" />
        </div>
      </div>
    </section>
  );
}
