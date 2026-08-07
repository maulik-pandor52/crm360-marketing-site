import { logos } from "@/lib/site-data";

export function TrustedBy() {
  const repeated = [...logos, ...logos];

  return (
    <section id="trusted" className="overflow-hidden border-y border-slate-200/70 bg-white/70 py-8">
      <div className="section-shell">
        <p className="text-center text-sm font-medium text-slate-500">
          Trusted by modern sales, property, finance, and operations teams
        </p>
      </div>
      <div className="mt-6 flex overflow-hidden">
        <div className="flex min-w-max animate-marquee items-center gap-4 pr-4">
          {repeated.map((logo, index) => (
            <div
              key={`${logo}-${index}`}
              className="flex h-12 min-w-40 items-center justify-center rounded-md border border-slate-200 bg-white px-6 text-sm font-bold text-slate-500 shadow-sm"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
