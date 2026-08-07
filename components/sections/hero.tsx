"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import gsap from "gsap";
import { ArrowDown, BarChart3, CheckCircle2, CircleDollarSign, Users, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { useGsap } from "@/hooks/use-gsap";
import { heroCards } from "@/lib/site-data";

const demoVideoUrl = process.env.NEXT_PUBLIC_DEMO_VIDEO_URL ?? "";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.12 }
  }
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.68, ease: "easeOut" } }
};

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const videoTriggerRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const modalTitleId = useId();
  const shouldReduceMotion = useReducedMotion();
  const [videoOpen, setVideoOpen] = useState(false);
  const video = getVideoSource(demoVideoUrl);

  useGsap(({ prefersReducedMotion }) => {
    const section = heroRef.current;
    if (!section || prefersReducedMotion) return;

    return gsap.context(() => {
      gsap.to(".hero-dashboard", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 1
        }
      });

      gsap.to(".floating-card", {
        y: -16,
        repeat: -1,
        yoyo: true,
        duration: 2.8,
        stagger: 0.28,
        ease: "sine.inOut"
      });
    }, section);
  }, []);

  useEffect(() => {
    if (!videoOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousActiveElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const getFocusableElements = () =>
      Array.from(
        modalRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), iframe, video, [tabindex]:not([tabindex="-1"])'
        ) ?? []
      ).filter((element) => !element.hasAttribute("disabled") && element.tabIndex !== -1);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setVideoOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = getFocusableElements();
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement || !lastElement) {
        event.preventDefault();
        return;
      }

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      }

      if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousActiveElement?.focus();
    };
  }, [videoOpen]);

  return (
    <section
      ref={heroRef}
      className="relative isolate overflow-hidden bg-hero-mesh mesh-animated pt-32 animate-gradient-shift sm:pt-36"
    >
      <div className="premium-grid absolute inset-0 -z-10" />
      <div className="section-shell grid min-h-[calc(100svh-48px)] items-center gap-10 pb-16 lg:grid-cols-[0.95fr_1.05fr] lg:pb-20">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">
          <motion.div
            variants={item}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-sm font-semibold text-brand-blue shadow-sm"
          >
            <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
            Sales, HRMS, invoicing, and automations in one CRM
          </motion.div>
          <motion.h1
            variants={item}
            className="text-balance text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl"
          >
            CRM360 Revenue Operating System
          </motion.h1>
          <motion.p variants={item} className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Manage sales, HR, operations, invoices, and reporting from one powerful cloud CRM
            built for teams that need speed, control, and a cleaner way to grow.
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#contact" className="sm:min-w-40">
              Book Demo
            </Button>
            <Button
              buttonRef={videoTriggerRef}
              variant="secondary"
              icon="play"
              className="sm:min-w-40"
              ariaLabel="Watch CRM360 product video"
              onClick={() => setVideoOpen(true)}
            >
              Watch Video
            </Button>
          </motion.div>
          <motion.div variants={item} className="mt-10 grid max-w-xl grid-cols-3 gap-4">
            {[
              ["45%", "Higher conversions"],
              ["8 hrs", "Saved weekly"],
              ["99.9%", "Cloud uptime"]
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-2xl font-semibold text-slate-950">{value}</p>
                <p className="mt-1 text-sm text-slate-500">{label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <div className="relative hero-dashboard mx-auto w-full max-w-2xl lg:max-w-none">
          <DashboardMockup />
          {heroCards.map((card, index) => {
            const Icon = card.icon;
            const placement = [
              "left-0 top-10",
              "right-0 top-4",
              "left-4 bottom-16",
              "right-6 bottom-10",
              "left-1/2 top-1/2 hidden -translate-x-1/2 lg:flex"
            ][index];

            return (
              <GlassCard
                key={card.label}
                className={`floating-card absolute ${placement} z-10 hidden items-center gap-3 p-3 shadow-card sm:flex`}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-blue-50 text-brand-blue">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-950">{card.value}</span>
                  <span className="block text-xs text-slate-500">{card.label}</span>
                </span>
              </GlassCard>
            );
          })}
        </div>
      </div>
      <a
        href="#trusted"
        aria-label="Scroll to trusted by section"
        className="absolute bottom-5 left-1/2 hidden h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-500 shadow-sm transition hover:text-brand-blue focus:outline-none focus:ring-4 focus:ring-blue-100 md:flex"
      >
        <ArrowDown aria-hidden="true" className="h-4 w-4 animate-bounce" />
      </a>

      <AnimatePresence>
        {videoOpen ? (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/70 px-4 backdrop-blur-sm"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            onClick={() => setVideoOpen(false)}
          >
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={modalTitleId}
              className="relative w-full max-w-4xl overflow-hidden rounded-lg border border-white/10 bg-slate-950 shadow-glow"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <h2 id={modalTitleId} className="text-base font-semibold text-white">
                  CRM360 product walkthrough
                </h2>
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close video"
                  onClick={() => setVideoOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus:ring-4 focus:ring-blue-300/40"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
              <div className="aspect-video bg-slate-900">
                {video ? <VideoPlayer video={video} /> : <VideoNotConfigured />}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

function getVideoSource(url: string) {
  if (!url) return null;

  const trimmedUrl = url.trim();
  const youtubeMatch = trimmedUrl.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]+)/);

  if (youtubeMatch?.[1]) {
    return { type: "embed" as const, src: `https://www.youtube.com/embed/${youtubeMatch[1]}?rel=0` };
  }

  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmedUrl)) {
    return { type: "video" as const, src: trimmedUrl };
  }

  return { type: "embed" as const, src: trimmedUrl };
}

function VideoPlayer({ video }: { video: NonNullable<ReturnType<typeof getVideoSource>> }) {
  if (video.type === "video") {
    return (
      <video
        className="h-full w-full"
        src={video.src}
        controls
        playsInline
        preload="metadata"
        aria-label="CRM360 product video"
      />
    );
  }

  return (
    <iframe
      title="CRM360 product video"
      src={video.src}
      className="h-full w-full"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
    />
  );
}

function VideoNotConfigured() {
  return (
    <div className="flex h-full items-center justify-center px-6 text-center">
      <p className="max-w-md text-sm leading-6 text-white/70">
        Add NEXT_PUBLIC_DEMO_VIDEO_URL to show your hosted product walkthrough here.
      </p>
    </div>
  );
}

function DashboardMockup() {
  return (
    <GlassCard className="relative overflow-hidden p-3 shadow-glow">
      <div className="rounded-md border border-slate-200 bg-slate-950 p-3">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <div className="h-2 w-28 rounded-full bg-white/15" />
        </div>
        <div className="grid gap-3 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-md bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Pipeline
              </span>
              <CircleDollarSign aria-hidden="true" className="h-5 w-5 text-brand-blue" />
            </div>
            <p className="mt-3 text-3xl font-semibold text-slate-950">$426K</p>
            <div className="mt-5 space-y-3">
              {["Qualified", "Proposal", "Negotiation", "Won"].map((stage, index) => (
                <div key={stage}>
                  <div className="mb-1 flex justify-between text-xs text-slate-500">
                    <span>{stage}</span>
                    <span>{[72, 58, 44, 31][index]}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan"
                      style={{ width: `${[72, 58, 44, 31][index]}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-md bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Live revenue board
              </span>
              <BarChart3 aria-hidden="true" className="h-5 w-5 text-brand-violet" />
            </div>
            <div className="mt-5 flex h-40 items-end gap-2">
              {[52, 74, 46, 88, 68, 94, 78, 104, 86].map((height, index) => (
                <div
                  key={height}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-brand-blue via-brand-cyan to-brand-violet"
                  style={{ height: `${height}%`, opacity: 0.55 + index * 0.04 }}
                />
              ))}
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Metric icon={<Users aria-hidden="true" className="h-4 w-4" />} label="Active reps" value="128" />
              <Metric icon={<CheckCircle2 aria-hidden="true" className="h-4 w-4" />} label="Tasks done" value="2.4K" />
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-md border border-slate-100 bg-slate-50 p-3">
      <div className="mb-2 flex items-center gap-2 text-brand-blue">
        {icon}
        <span className="text-xs font-medium text-slate-500">{label}</span>
      </div>
      <p className="text-xl font-semibold text-slate-950">{value}</p>
    </div>
  );
}
