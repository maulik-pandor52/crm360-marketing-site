"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navLinks } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const mobileMenuId = "crm360-mobile-menu";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50"
    >
      <nav className="section-shell" aria-label="Primary navigation">
        <div className="glass-panel flex h-16 items-center justify-between rounded-full px-4 sm:px-5">
          <Link href="/" className="flex items-center gap-2" aria-label="CRM360 home">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-blue text-white shadow-glow">
              <Sparkles aria-hidden="true" className="h-4 w-4" />
            </span>
            <span className="text-lg font-bold tracking-tight text-slate-950">CRM360</span>
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition hover:text-brand-blue focus:outline-none focus:ring-4 focus:ring-blue-100"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <Button href="#contact" className="min-h-10 px-5">
              Book Demo
            </Button>
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls={mobileMenuId}
            onClick={() => setOpen((value) => !value)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 transition focus:outline-none focus:ring-4 focus:ring-blue-100 lg:hidden"
          >
            {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>

        <motion.div
          id={mobileMenuId}
          initial={false}
          animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
          className={cn("overflow-hidden lg:hidden", !open && "pointer-events-none")}
        >
          <div className="glass-panel mt-3 rounded-lg p-4">
            <div className="grid gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-brand-blue focus:outline-none focus:ring-4 focus:ring-blue-100"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <Button href="#contact" className="mt-3 w-full">
              Book Demo
            </Button>
          </div>
        </motion.div>
      </nav>
    </motion.header>
  );
}
