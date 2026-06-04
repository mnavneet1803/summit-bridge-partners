"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig, navItems, ctas } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled || mobileOpen ? "glass-nav shadow-sm" : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between px-5 sm:px-6 lg:h-[4.75rem] lg:px-8">
          <Link href="/" className="group flex min-w-0 flex-col">
            <span className="truncate font-display text-lg font-bold text-navy-900 lg:text-xl">
              {siteConfig.name}
            </span>
            <span className="hidden truncate text-[0.6875rem] text-slate-500 sm:block">
              {siteConfig.tagline}
            </span>
          </Link>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3.5 py-2 text-[0.9375rem] font-medium text-slate-600 transition-colors hover:bg-slate-100/80 hover:text-navy-900"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={siteConfig.phoneHref}
              className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-100 xl:flex"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-light">
                <Phone className="h-4 w-4 text-accent" aria-hidden />
              </span>
              {siteConfig.phone}
            </a>
            <Button href={ctas.primary.href} size="sm">
              Free Consultation
            </Button>
          </div>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-border/80 bg-white/80 text-navy-900 lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-navy-950/20 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu overlay"
          />
          <div className="absolute inset-x-0 top-[4.25rem] max-h-[calc(100vh-4.25rem)] overflow-y-auto border-b border-border bg-white px-5 pb-8 pt-4 shadow-xl">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-4 py-3.5 text-base font-medium text-navy-900 active:bg-slate-50"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-6 space-y-3 border-t border-border pt-6">
              <a
                href={siteConfig.phoneHref}
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-navy-900/10 bg-slate-50 font-semibold text-navy-900"
              >
                <Phone className="h-4 w-4 text-accent" aria-hidden />
                Call {siteConfig.phone}
              </a>
              <Button href={ctas.primary.href} className="w-full" size="lg">
                {ctas.primary.label}
              </Button>
              <Button href={ctas.secondary.href} variant="secondary" className="w-full" size="lg">
                {ctas.secondary.label}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
