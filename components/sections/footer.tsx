"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Github, Linkedin, Mail, Sparkles, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { footerLinks } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { newsletterSchema } from "@/lib/validation";

const socialLinks = [
  { label: "CRM360 on X", href: "https://twitter.com", icon: Twitter },
  { label: "CRM360 on LinkedIn", href: "https://www.linkedin.com", icon: Linkedin },
  { label: "CRM360 on GitHub", href: "https://github.com", icon: Github },
  { label: "Email CRM360", href: "mailto:hello@crm360.io", icon: Mail }
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const submitNewsletter = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(null);

    const result = newsletterSchema.safeParse({ email });
    if (!result.success) {
      setStatus({ type: "error", message: result.error.flatten().fieldErrors.email?.[0] ?? "Enter a valid email." });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data)
      });
      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(payload.message ?? "Unable to subscribe right now.");
      }

      setEmail("");
      setStatus({ type: "success", message: payload.message ?? "You are subscribed." });
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Unable to subscribe right now."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-white py-12">
      <div className="section-shell">
        <div className="grid gap-10 border-b border-slate-200 pb-10 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-blue text-white">
                <Sparkles aria-hidden="true" className="h-4 w-4" />
              </span>
              <span className="text-lg font-bold text-slate-950">CRM360</span>
            </Link>
            <p className="mt-4 max-w-sm leading-7 text-slate-600">
              Premium CRM software for sales, HRMS, invoicing, automation, and revenue reporting.
            </p>
            <div className="mt-5 flex gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-brand-blue hover:text-brand-blue focus:outline-none focus:ring-4 focus:ring-blue-100"
                  >
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </Link>
                );
              })}
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="font-semibold text-slate-950">{group.title}</h3>
              <div className="mt-4 grid gap-3">
                {group.links.map((link) => (
                  <Link key={link.label} href={link.href} className="text-sm text-slate-500 transition hover:text-brand-blue focus:outline-none focus:ring-4 focus:ring-blue-100">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-5 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-sm text-slate-500">© 2026 CRM360. All rights reserved.</p>
          <form className="flex w-full flex-col gap-3 lg:w-auto" onSubmit={submitNewsletter} noValidate>
            <div className="flex w-full flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Work email for newsletter
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Work email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={status?.type === "error"}
                aria-describedby={status ? "newsletter-status" : undefined}
                className="h-12 rounded-full border border-slate-200 bg-slate-50 px-5 text-sm outline-none transition focus:border-brand-blue focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
              <Button type="submit" disabled={loading} className="min-h-12">
                {loading ? "Subscribing..." : "Newsletter"}
              </Button>
            </div>
            {status ? (
              <p
                id="newsletter-status"
                role="status"
                aria-live="polite"
                className={cn("text-sm font-medium", status.type === "success" ? "text-emerald-600" : "text-red-600")}
              >
                {status.message}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </footer>
  );
}
