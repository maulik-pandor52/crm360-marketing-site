import { AnimatedCounter } from "@/components/ui/animated-counter";
import { stats } from "@/lib/site-data";

export function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-20 text-white">
      <div className="absolute inset-0 bg-hero-mesh opacity-60" />
      <div className="section-shell relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-lg border border-white/10 bg-white/[0.08] p-6 text-center backdrop-blur-xl">
            <p className="text-4xl font-semibold tracking-tight sm:text-5xl">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
            </p>
            <p className="mt-3 text-sm font-medium text-white/65">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
