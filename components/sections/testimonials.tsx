"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, type PanInfo } from "framer-motion";
import { Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/site-data";

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const orderedTestimonials = testimonials.map((_, index) => testimonials[(active + index) % testimonials.length]);

  useEffect(() => {
    if (paused) return;

    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % testimonials.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [paused]);

  const handleDragEnd = (_event: PointerEvent, info: PanInfo) => {
    if (info.offset.x < -60) {
      setActive((value) => (value + 1) % testimonials.length);
    }

    if (info.offset.x > 60) {
      setActive((value) => (value - 1 + testimonials.length) % testimonials.length);
    }
  };

  return (
    <section className="py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Customers"
          title="Revenue teams choose CRM360 when the old stack gets too slow."
          description="Designed for clarity, adoption, and measurable improvements across sales and operations workflows."
        />

        <div
          className="mt-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <motion.div
            key={active}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={handleDragEnd}
            initial={{ opacity: 0.96, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid cursor-grab gap-5 active:cursor-grabbing lg:grid-cols-3"
            aria-live="polite"
          >
            {orderedTestimonials.map((testimonial, index) => (
              <motion.article
                key={testimonial.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
                whileHover={{ y: -8 }}
                className="rounded-lg border border-slate-200 bg-white p-6 shadow-card"
              >
                <div className="flex gap-1 text-amber-400" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} aria-hidden="true" className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-6 leading-8 text-slate-600">&ldquo;{testimonial.review}&rdquo;</p>
                <div className="mt-8 flex items-center gap-3">
                  <Image
                    src={testimonial.avatar}
                    alt={`${testimonial.name} profile photo`}
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-full object-cover"
                    sizes="48px"
                  />
                  <div>
                    <p className="font-semibold text-slate-950">{testimonial.name}</p>
                    <p className="text-sm text-slate-500">{testimonial.role}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>

          <div className="mt-8 flex justify-center gap-2" aria-label="Testimonial carousel navigation">
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.name}
                type="button"
                aria-label={`Show testimonial from ${testimonial.name}`}
                aria-current={active === index}
                onClick={() => setActive(index)}
                className={`h-2.5 rounded-full transition focus:outline-none focus:ring-4 focus:ring-blue-100 ${
                  active === index ? "w-8 bg-brand-blue" : "w-2.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

