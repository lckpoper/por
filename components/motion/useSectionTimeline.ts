"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAnimationContext } from "./AnimationProvider";

interface SectionTimelineOptions {
  id: string;
  start?: string;
  end?: string;
  scrub?: boolean | number;
}

export function useSectionTimeline({ id, start = "top 80%", end = "bottom top", scrub = true }: SectionTimelineOptions) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { registerSection } = useAnimationContext();

  useLayoutEffect(() => {
    if (!sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start,
          end,
          scrub
        }
      });

      registerSection(id, timeline);
    }, sectionRef);

    return () => ctx.revert();
  }, [id, start, end, scrub, registerSection]);

  return sectionRef;
}
