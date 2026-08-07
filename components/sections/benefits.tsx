"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { benefits } from "@/lib/site-data";

export function BenefitsSection() {
  return (
    <section id="benefits" className="bg-white py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Why choose CRM360"
          title="Built for teams that want less tool-hopping and more closing."
          description="CRM360 brings the daily operating work into one secure, cloud-based platform that scales with every function."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <motion.article
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35 }}
                className="rounded-lg border border-slate-200 bg-slate-50 p-6 shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-white text-brand-blue shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-950">{benefit.title}</h3>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
