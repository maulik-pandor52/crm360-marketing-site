"use client";

import { useRef } from "react";
import gsap from "gsap";
import { CalendarDays, KanbanSquare, LineChart, MessagesSquare } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { useGsap } from "@/hooks/use-gsap";

export function DashboardPreview() {
  const ref = useRef<HTMLElement>(null);

  useGsap(({ prefersReducedMotion }) => {
    const section = ref.current;
    if (!section || prefersReducedMotion) return;

    return gsap.context(() => {
      gsap.from(".dashboard-layer", {
        opacity: 0,
        y: 42,
        scale: 0.96,
        stagger: 0.09,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 65%"
        }
      });
    }, section);
  }, []);

  return (
    <section id="demo" ref={ref} className="relative overflow-hidden py-24 sm:py-28">
      <div className="absolute inset-0 bg-hero-mesh opacity-80" />
      <div className="section-shell relative">
        <SectionHeading
          eyebrow="Dashboard preview"
          title="A clean operating room for every customer moment."
          description="CRM360 combines pipeline, activity, calendar, invoices, and analytics into a premium interface built for scanning and fast decisions."
        />

        <Reveal className="mt-14">
          <div className="mx-auto max-w-6xl rounded-lg bg-slate-900 p-3 shadow-glow">
            <div className="rounded-md border border-white/10 bg-slate-950 p-4">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-amber-300" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                </div>
                <div className="flex gap-2">
                  {["Revenue", "Pipeline", "Team"].map((tab, index) => (
                    <span
                      key={tab}
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        index === 0 ? "bg-white text-slate-950" : "bg-white/10 text-white/70"
                      }`}
                    >
                      {tab}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
                <GlassCard className="dashboard-layer bg-white p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-500">Revenue forecast</p>
                      <p className="mt-2 text-3xl font-semibold text-slate-950">$1.28M</p>
                    </div>
                    <LineChart className="h-6 w-6 text-brand-blue" />
                  </div>
                  <div className="mt-8 flex h-64 items-end gap-3">
                    {[42, 58, 72, 56, 84, 68, 92, 76, 98, 88, 110, 96].map((height, index) => (
                      <div key={`${height}-${index}`} className="flex flex-1 flex-col items-center gap-2">
                        <div
                          className="w-full rounded-t-md bg-gradient-to-t from-brand-blue via-brand-cyan to-brand-violet"
                          style={{ height: `${height}px` }}
                        />
                        <span className="text-[10px] font-medium text-slate-400">{index + 1}</span>
                      </div>
                    ))}
                  </div>
                </GlassCard>

                <div className="grid gap-4">
                  <GlassCard className="dashboard-layer bg-white p-5">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-slate-950">Kanban movement</p>
                      <KanbanSquare className="h-5 w-5 text-brand-cyan" />
                    </div>
                    <div className="mt-5 grid grid-cols-3 gap-2">
                      {["New", "Active", "Won"].map((lane, index) => (
                        <div key={lane} className="rounded-md bg-slate-50 p-2">
                          <p className="text-xs font-semibold text-slate-500">{lane}</p>
                          <div className="mt-3 space-y-2">
                            {[0, 1, 2].map((card) => (
                              <div
                                key={card}
                                className="h-10 rounded-md bg-white shadow-sm"
                                style={{ opacity: 1 - (card + index) * 0.08 }}
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </GlassCard>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <MiniPanel icon={<CalendarDays className="h-5 w-5" />} title="Calendar" value="42 demos" />
                    <MiniPanel icon={<MessagesSquare className="h-5 w-5" />} title="WhatsApp" value="1.8K chats" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function MiniPanel({ icon, title, value }: { icon: React.ReactNode; title: string; value: string }) {
  return (
    <GlassCard className="dashboard-layer bg-white p-5">
      <div className="flex items-center gap-3 text-brand-blue">{icon}</div>
      <p className="mt-4 text-sm text-slate-500">{title}</p>
      <p className="mt-1 text-xl font-semibold text-slate-950">{value}</p>
    </GlassCard>
  );
}


