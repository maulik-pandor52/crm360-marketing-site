"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGsap } from "@/hooks/use-gsap";

type AnimatedCounterProps = {
  value: number;
  suffix?: string;
  decimals?: number;
};

export function AnimatedCounter({ value, suffix = "", decimals = 0 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGsap(({ prefersReducedMotion }) => {
    const node = ref.current;
    if (!node) return;

    if (prefersReducedMotion) {
      node.textContent = `${value.toFixed(decimals)}${suffix}`;
      return;
    }

    const counter = { value: 0 };
    return gsap.context(() => {
      gsap.to(counter, {
        value,
        duration: 2.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: node,
          start: "top 84%",
          once: true
        },
        onUpdate: () => {
          node.textContent = `${counter.value.toFixed(decimals)}${suffix}`;
        }
      });
    }, node);
  }, [value, suffix, decimals]);

  return <span ref={ref}>0{suffix}</span>;
}
