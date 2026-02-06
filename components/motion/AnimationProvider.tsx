"use client";

import { createContext, useContext, useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface AnimationContextValue {
  masterTimeline: gsap.core.Timeline;
  registerSection: (id: string, timeline: gsap.core.Timeline) => void;
}

const AnimationContext = createContext<AnimationContextValue | null>(null);

export function AnimationProvider({ children }: { children: React.ReactNode }) {
  const masterTimeline = useRef<gsap.core.Timeline>(gsap.timeline());
  const sectionTimelines = useRef(new Map<string, gsap.core.Timeline>());

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.config({
      ignoreMobileResize: true,
      autoRefreshEvents: "visibilitychange,DOMContentLoaded,load"
    });

    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const velocity = Math.abs(self.getVelocity());
        const clamped = Math.min(velocity / 2200, 1.2);
        document.documentElement.style.setProperty("--scroll-velocity", clamped.toFixed(3));
      }
    });

    return () => {
      trigger.kill();
      ScrollTrigger.getAll().forEach((instance) => instance.kill());
    };
  }, []);

  const registerSection = (id: string, timeline: gsap.core.Timeline) => {
    sectionTimelines.current.set(id, timeline);
    masterTimeline.current.add(timeline, "<");
  };

  const value = useMemo(
    () => ({
      masterTimeline: masterTimeline.current,
      registerSection
    }),
    []
  );

  return <AnimationContext.Provider value={value}>{children}</AnimationContext.Provider>;
}

export function useAnimationContext() {
  const context = useContext(AnimationContext);
  if (!context) {
    throw new Error("useAnimationContext must be used within AnimationProvider");
  }
  return context;
}
