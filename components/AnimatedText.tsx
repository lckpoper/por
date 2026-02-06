"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import clsx from "clsx";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export function AnimatedText({ text, className, delay = 0 }: AnimatedTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const words = containerRef.current.querySelectorAll("span");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        {
          y: 40,
          rotationX: 65,
          opacity: 0,
          filter: "blur(10px)",
          transformOrigin: "center bottom"
        },
        {
          y: 0,
          rotationX: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.06,
          delay,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%"
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={containerRef} className={clsx("flex flex-wrap", className)}>
      {text.split(" ").map((word, index) => (
        <span key={`${word}-${index}`} className="mr-2 inline-block">
          {word}
        </span>
      ))}
    </div>
  );
}
