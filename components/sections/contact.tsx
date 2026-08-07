"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { contactSchema, type ContactFormValues } from "@/lib/validation";
import { cn } from "@/lib/utils";

const fields: Array<{
  name: keyof Pick<ContactFormValues, "name" | "email" | "company" | "phone">;
  label: string;
  type: string;
  placeholder: string;
}> = [
  { name: "name", label: "Name", type: "text", placeholder: "Aarav Mehta" },
  { name: "email", label: "Email", type: "email", placeholder: "aarav@company.com" },
  { name: "company", label: "Company", type: "text", placeholder: "NovaWorks" },
  { name: "phone", label: "Phone", type: "tel", placeholder: "+1 555 014 982" }
];

export function ContactSection() {
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      company: "",
      phone: "",
      message: ""
    }
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      });
      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(payload.message ?? "Something went wrong. Please try again.");
      }

      setStatus({ type: "success", message: payload.message ?? "Your demo request was sent." });
      reset();
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Something went wrong. Please try again."
      });
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-slate-950 py-24 text-white sm:py-28">
      <div className="absolute inset-0 bg-hero-mesh opacity-70" />
      <div className="section-shell relative">
        <SectionHeading
          eyebrow="Book demo"
          title="See how CRM360 can replace disconnected sales and operations tools."
          description="Tell us about your workflow and a product specialist will map CRM360 to your lead sources, team structure, and reporting needs."
          tone="dark"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-4">
            {[
              { icon: Mail, label: "Email", value: "hello@crm360.io" },
              { icon: Phone, label: "Phone", value: "+1 555 013 2468" },
              { icon: MapPin, label: "Office", value: "San Francisco, Bengaluru, Remote" }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <GlassCard key={item.label} className="border-white/10 bg-white/[0.08] p-5 text-white">
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-md bg-white text-brand-blue">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-sm text-white/55">{item.label}</span>
                      <span className="block font-semibold">{item.value}</span>
                    </span>
                  </div>
                </GlassCard>
              );
            })}
          </div>

          <GlassCard className="border-white/10 bg-white p-5 text-slate-950 sm:p-6">
            <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                {fields.map((field) => {
                  const errorId = `${field.name}-error`;

                  return (
                    <label key={field.name} className="grid gap-2 text-sm font-semibold text-slate-700">
                      {field.label}
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        required
                        aria-invalid={Boolean(errors[field.name])}
                        aria-describedby={errors[field.name] ? errorId : undefined}
                        autoComplete={field.name === "email" ? "email" : field.name === "phone" ? "tel" : "on"}
                        className={cn(
                          "h-12 rounded-md border border-slate-200 bg-slate-50 px-4 text-sm font-normal text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-brand-blue focus:bg-white focus:ring-4 focus:ring-blue-100",
                          errors[field.name] && "border-red-300 focus:border-red-500 focus:ring-red-100"
                        )}
                        {...register(field.name)}
                      />
                      {errors[field.name]?.message ? (
                        <span id={errorId} className="text-xs font-medium text-red-600">
                          {errors[field.name]?.message}
                        </span>
                      ) : null}
                    </label>
                  );
                })}
              </div>
              <label className="grid gap-2 text-sm font-semibold text-slate-700">
                Message
                <textarea
                  rows={5}
                  placeholder="Tell us about your team, lead sources, and current CRM stack."
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={cn(
                    "resize-none rounded-md border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-brand-blue focus:bg-white focus:ring-4 focus:ring-blue-100",
                    errors.message && "border-red-300 focus:border-red-500 focus:ring-red-100"
                  )}
                  {...register("message")}
                />
                {errors.message?.message ? (
                  <span id="message-error" className="text-xs font-medium text-red-600">
                    {errors.message.message}
                  </span>
                ) : null}
              </label>

              {status ? (
                <p
                  role="status"
                  aria-live="polite"
                  className={cn(
                    "rounded-md px-4 py-3 text-sm font-semibold",
                    status.type === "success" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
                  )}
                >
                  {status.message}
                </p>
              ) : null}

              <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                {isSubmitting ? "Booking..." : "Book Demo"}
              </Button>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
