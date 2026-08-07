"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { featureCards } from "@/lib/site-data";

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Core platform"
          title="One CRM that connects revenue, people, and finance workflows."
          description="CRM360 gives every team the right workspace while keeping the customer record, tasks, invoices, and reports perfectly aligned."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {featureCards.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <Reveal key={feature.title} delay={index * 0.08}>
                <motion.article
                  whileHover={{ y: -8, scale: 1.01 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  <GlassCard className="group flex h-full flex-col overflow-hidden p-6">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-md bg-gradient-to-br ${feature.color} text-white shadow-glow`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-7 text-2xl font-semibold text-slate-950">{feature.title}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{feature.description}</p>

                    <div className="mt-7 rounded-md border border-slate-100 bg-slate-50 p-4">
                      <FeatureIllustration index={index} />
                    </div>

                    <ul className="mt-7 space-y-3">
                      {feature.points.map((point) => (
                        <li key={point} className="flex items-center gap-3 text-sm text-slate-600">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-brand-blue">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FeatureIllustration({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="space-y-3">
        {["Facebook Lead", "WhatsApp", "Website Form"].map((item, cardIndex) => (
          <div key={item} className="flex items-center justify-between rounded-md bg-white p-3 shadow-sm">
            <div>
              <p className="text-sm font-semibold text-slate-900">{item}</p>
              <p className="text-xs text-slate-500">Assigned to Team {cardIndex + 1}</p>
            </div>
            <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-600">
              New
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="grid grid-cols-2 gap-3">
        {["Attendance", "Payroll", "Leave", "Roles"].map((item, cardIndex) => (
          <div key={item} className="rounded-md bg-white p-3 shadow-sm">
            <div className="mb-3 h-2 w-10 rounded-full bg-blue-100" />
            <p className="text-sm font-semibold text-slate-900">{item}</p>
            <p className="mt-1 text-xs text-slate-500">{[96, 82, 14, 24][cardIndex]} records</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="rounded-md bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <p className="text-sm font-semibold text-slate-900">Invoice #CRM-2048</p>
        <p className="text-sm font-bold text-brand-blue">$12,400</p>
      </div>
      <div className="mt-4 space-y-2">
        {[86, 62, 44].map((width) => (
          <div key={width} className="h-2 rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-gradient-to-r from-brand-cyan to-emerald-400" style={{ width: `${width}%` }} />
          </div>
        ))}
      </div>
    </div>
  );
}
