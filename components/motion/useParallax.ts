"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ParallaxOptions {
  trigger?: HTMLElement | null;
  target: HTMLElement | null;
  distance?: number;
  start?: string;
  end?: string;
}

export function useParallax({ trigger, target, distance = 120, start = "top bottom", end = "bottom top" }: ParallaxOptions) {
  useLayoutEffect(() => {
    if (!target) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        target,
        { y: -distance },
        {
          y: distance,
          ease: "none",
          scrollTrigger: {
            trigger: trigger ?? target,
            start,
            end,
            scrub: true
          }
        }
      );
    }, target);

    return () => ctx.revert();
  }, [trigger, target, distance, start, end]);
}
