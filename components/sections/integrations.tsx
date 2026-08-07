"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { SectionHeading } from "@/components/ui/section-heading";
import { useGsap } from "@/hooks/use-gsap";
import { integrations } from "@/lib/site-data";

export function IntegrationsSection() {
  const ref = useRef<HTMLElement>(null);

  useGsap(({ prefersReducedMotion }) => {
    const section = ref.current;
    if (!section || prefersReducedMotion) return;

    return gsap.context(() => {
      gsap.from(".integration-card", {
        opacity: 0,
        y: 30,
        stagger: 0.05,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 68%"
        }
      });

      gsap.to(".connector-line", {
        backgroundPosition: "220px 0, 0 220px",
        duration: 6,
        repeat: -1,
        ease: "none"
      });
    }, section);
  }, []);

  return (
    <section id="integrations" ref={ref} className="relative overflow-hidden bg-slate-950 py-24 text-white sm:py-28">
      <div className="absolute inset-0 bg-hero-mesh opacity-70" />
      <div className="absolute inset-0 premium-grid opacity-20" />
      <div className="section-shell relative">
        <SectionHeading
          eyebrow="Integrations"
          title="Connect every source that creates revenue."
          description="Bring leads from ad channels, property portals, chat, spreadsheets, email, automations, and custom systems into one operational command center."
          tone="dark"
        />

        <div className="relative mt-14">
          <div className="connector-line" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {integrations.map((integration) => {
              const Icon = integration.icon;

              return (
                <motion.div
                  key={integration.label}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.25 }}
                  className="integration-card relative z-10 rounded-lg border border-white/10 bg-white/[0.08] p-5 shadow-card backdrop-blur-xl"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-white text-brand-blue">
                    <IntegrationLogo label={integration.label} fallback={<Icon aria-hidden="true" className="h-5 w-5" />} />
                  </div>
                  <p className="mt-5 text-sm font-semibold text-white">{integration.label}</p>
                  <div className="mt-4 h-1 rounded-full bg-white/10">
                    <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-brand-cyan to-brand-violet" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function IntegrationLogo({ label, fallback }: { label: string; fallback: React.ReactNode }) {
  if (label === "Facebook Lead Ads") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 text-[#1877F2]">
        <path fill="currentColor" d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.23.2 2.23.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22C18.34 21.24 22 17.08 22 12.06Z" />
      </svg>
    );
  }

  if (label === "WhatsApp") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 text-[#25D366]">
        <path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.5 14.97L2.3 22l5.15-1.2A9.95 9.95 0 1 0 12.04 2Zm0 1.8a8.16 8.16 0 1 1-4.16 15.17l-.32-.19-3.04.7.73-2.96-.2-.33A8.15 8.15 0 0 1 12.04 3.8Zm-3.2 3.98c-.18 0-.47.07-.72.34-.25.28-.95.93-.95 2.26 0 1.33.97 2.62 1.1 2.8.14.18 1.88 3.02 4.65 4.11 2.3.9 2.77.72 3.27.68.5-.05 1.62-.66 1.85-1.3.23-.64.23-1.18.16-1.3-.07-.12-.25-.19-.53-.33-.28-.14-1.62-.8-1.87-.89-.25-.1-.44-.14-.62.14-.19.28-.72.89-.88 1.07-.16.19-.32.21-.6.07-.28-.14-1.17-.43-2.23-1.37-.82-.74-1.38-1.64-1.54-1.92-.16-.28-.02-.43.12-.57.12-.12.28-.32.42-.49.14-.16.19-.28.28-.46.1-.19.05-.35-.02-.49-.07-.14-.62-1.5-.86-2.05-.22-.53-.46-.46-.62-.47h-.53Z" />
      </svg>
    );
  }

  if (label === "Gmail") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
        <path fill="#EA4335" d="M3.5 6.5 12 12.9l8.5-6.4v10.7c0 .72-.58 1.3-1.3 1.3H4.8c-.72 0-1.3-.58-1.3-1.3V6.5Z" />
        <path fill="#FBBC04" d="M3.5 6.5 12 12.9 3.5 17.8V6.5Z" />
        <path fill="#34A853" d="m20.5 6.5-8.5 6.4 8.5 4.9V6.5Z" />
        <path fill="#4285F4" d="M4.8 5.5h14.4c.72 0 1.3.58 1.3 1.3v.1L12 13.3 3.5 6.9v-.1c0-.72.58-1.3 1.3-1.3Z" />
      </svg>
    );
  }

  if (label === "Google Sheets") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
        <path fill="#0F9D58" d="M6 2h8l5 5v15H6V2Z" />
        <path fill="#87CEAC" d="M14 2v5h5l-5-5Z" />
        <path fill="#fff" d="M8 10h8v7H8v-7Zm1.2 1.2v1.4h2.2v-1.4H9.2Zm3.4 0v1.4h2.2v-1.4h-2.2Zm-3.4 2.6v1.8h2.2v-1.8H9.2Zm3.4 0v1.8h2.2v-1.8h-2.2Z" />
      </svg>
    );
  }

  if (label === "Zapier") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 text-[#FF4A00]">
        <path fill="currentColor" d="M10.9 2h2.2v7.1l5-5 1.6 1.6-5 5H22v2.2h-7.3l5 5-1.6 1.6-5-5V22h-2.2v-7.3l-5 5-1.6-1.6 5-5H2v-2.2h7.1l-5-5 1.6-1.6 5 5V2Z" />
      </svg>
    );
  }

  if (["IndiaMART", "99acres", "Housing"].includes(label)) {
    return <span className="text-xs font-black tracking-tight text-brand-blue">{label.slice(0, 2).toUpperCase()}</span>;
  }

  return fallback;
}
