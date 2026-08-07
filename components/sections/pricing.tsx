"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { pricingPlans } from "@/lib/site-data";

export function PricingSection() {
  return (
    <section id="pricing" className="bg-white py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Pricing preview"
          title="Simple plans that scale from focused teams to enterprise operations."
          description="Start with the core CRM, then add automation, HRMS, invoicing, integrations, and governance as your workflows mature."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <motion.article
              key={plan.name}
              whileHover={{ y: -8 }}
              className={`relative rounded-lg border p-6 shadow-sm ${
                plan.featured
                  ? "border-brand-blue bg-slate-950 text-white shadow-glow"
                  : "border-slate-200 bg-slate-50 text-slate-950"
              }`}
            >
              {plan.featured ? (
                <div className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-brand-blue">
                  <Sparkles className="h-3.5 w-3.5" />
                  Popular
                </div>
              ) : null}
              <h3 className="text-xl font-semibold">{plan.name}</h3>
              <p className={`mt-3 leading-7 ${plan.featured ? "text-white/65" : "text-slate-600"}`}>
                {plan.description}
              </p>
              <div className="mt-7 flex items-end gap-2">
                <p className="text-4xl font-semibold tracking-tight">{plan.price}</p>
                {plan.price !== "Custom" ? (
                  <p className={plan.featured ? "pb-1 text-white/55" : "pb-1 text-slate-500"}>/month</p>
                ) : null}
              </div>
              <ul className="mt-7 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full ${
                        plan.featured ? "bg-white/15 text-white" : "bg-blue-50 text-brand-blue"
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className={plan.featured ? "text-white/75" : "text-slate-600"}>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                href="#contact"
                variant={plan.featured ? "secondary" : "primary"}
                className="mt-8 w-full"
              >
                Get Started
              </Button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

