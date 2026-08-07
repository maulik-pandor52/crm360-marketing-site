"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function FAQSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="faq" className="py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions teams ask before moving to CRM360."
          description="Clear answers for the things that matter most when choosing a CRM for sales, HRMS, invoicing, and automation."
        />

        <div className="mx-auto mt-12 max-w-3xl divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white shadow-card">
          {faqs.map((faq, index) => {
            const open = active === index;
            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div key={faq.question}>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setActive(open ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left focus:outline-none focus:ring-4 focus:ring-blue-100"
                >
                  <span className="text-base font-semibold text-slate-950">{faq.question}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "h-5 w-5 shrink-0 text-slate-400 transition",
                      open && "rotate-180 text-brand-blue"
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 leading-7 text-slate-600">{faq.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
