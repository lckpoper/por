"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "../SectionHeading";

const specClusters = [
  {
    title: "Power systems",
    detail: "Hybrid and electric torque management with track-ready cooling and predictive deployment.",
    metrics: ["1,034 PS", "800V", "2-speed rear"]
  },
  {
    title: "Chassis intelligence",
    detail: "Active ride, torque vectoring, and adaptive damping calibrated for high-G stability.",
    metrics: ["PTV+", "PDCC", "PASMi"]
  },
  {
    title: "Driver interface",
    detail: "Curated HUD, telemetry overlay, and haptic cockpit ergonomics for immersive control.",
    metrics: ["Driver+", "Telemetry", "Sculpted"]
  }
];

export function SpecMatrix() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".spec-card",
        { y: 40, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          stagger: 0.15,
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
      <div className="container-screen">
        <SectionHeading
          eyebrow="Performance architecture"
          title="Engineering data-density"
          description="A technical grid layout communicates Porsche performance systems in a high-density, engineering-grade UI." 
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {specClusters.map((cluster) => (
            <div key={cluster.title} className="spec-card glass-panel relative overflow-hidden rounded-[32px] p-8">
              <div className="absolute inset-0 grid-lines opacity-30" />
              <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">{cluster.title}</p>
              <p className="mt-4 text-lg text-white/80 light:text-black/80">{cluster.detail}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {cluster.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="rounded-full border border-white/20 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-white/70 light:border-black/20 light:text-black/70"
                  >
                    {metric}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
