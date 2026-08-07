"use client";

import { useEffect, type DependencyList } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type GsapSetupOptions = {
  prefersReducedMotion: boolean;
};

export function useGsap(
  setup: (options: GsapSetupOptions) => gsap.Context | VoidFunction | void,
  deps: DependencyList = []
) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanup = setup({ prefersReducedMotion });

    return () => {
      if (typeof cleanup === "function") {
        cleanup();
        return;
      }

      cleanup?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
