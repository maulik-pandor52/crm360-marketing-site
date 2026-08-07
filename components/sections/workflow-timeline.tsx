"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { SectionHeading } from "@/components/ui/section-heading";
import { useGsap } from "@/hooks/use-gsap";
import { workflowSteps } from "@/lib/site-data";

export function WorkflowTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGsap(({ prefersReducedMotion }) => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || prefersReducedMotion) return;

    return gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(min-width: 768px)", () => {
        const distance = track.scrollWidth - section.clientWidth + 64;
        if (distance <= 0) return;

        gsap.to(track, {
          x: -distance,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance}`,
            scrub: 0.8,
            pin: true,
            invalidateOnRefresh: true
          }
        });
      });
    }, section);
  }, []);

  return (
    <section ref={sectionRef} className="overflow-hidden bg-white py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Workflow"
          title="From first touch to closed revenue, every handoff stays visible."
          description="A polished lead timeline gives teams the context and next action they need without digging through disconnected tools."
        />
      </div>

      <div className="workflow-scroll mt-16 overflow-x-auto overflow-y-hidden md:overflow-hidden scrollbar-hide">
        <div ref={trackRef} className="flex w-max gap-5 px-4 sm:px-[calc((100vw-1180px)/2)]">
          {workflowSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                key={step.title}
                whileHover={{ y: -6 }}
                className="relative w-[280px] rounded-lg border border-slate-200 bg-slate-50 p-6 shadow-sm sm:w-[340px]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-brand-blue text-white shadow-glow">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </div>
                <p className="mt-8 text-sm font-semibold text-brand-blue">Step 0{index + 1}</p>
                <h3 className="mt-2 text-2xl font-semibold text-slate-950">{step.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{step.description}</p>
                {index < workflowSteps.length - 1 ? (
                  <div className="absolute -right-5 top-1/2 hidden h-px w-5 bg-slate-300 sm:block" />
                ) : null}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}


