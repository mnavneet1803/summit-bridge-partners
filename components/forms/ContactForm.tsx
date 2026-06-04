"use client";

import { useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";

type ContactFormProps = {
  defaultIntent?: string;
  className?: string;
};

const businessTypes = [
  "Contractor / Trades",
  "Real Estate",
  "Restaurant / Food Service",
  "Dental / Medical",
  "Insurance / Financial",
  "Accounting",
  "Professional Services",
  "Retail",
  "Other",
];

const inputClass =
  "w-full rounded-xl border border-border/80 bg-white px-4 py-3.5 text-navy-900 shadow-xs transition-all placeholder:text-slate-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15";

export function ContactForm({ defaultIntent = "consultation", className }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitted(true);
    setLoading(false);
  };

  if (submitted) {
    return (
      <div
        className={cn(
          "rounded-[var(--radius-card)] border border-success/20 bg-success/5 px-6 py-10 text-center ring-1 ring-success/10",
          className,
        )}
      >
        <p className="font-display text-xl font-semibold text-navy-900">Thank you — we&apos;ve got your message!</p>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
          Expect a reply within one business day. We&apos;re looking forward to learning about your business.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-5", className)}>
      <input type="hidden" name="intent" value={defaultIntent} />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-semibold text-navy-900">
            Full Name *
          </label>
          <input id="name" name="name" type="text" required className={inputClass} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold text-navy-900">
            Email *
          </label>
          <input id="email" name="email" type="email" required className={inputClass} placeholder="you@business.com" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-navy-900">
            Phone
          </label>
          <input id="phone" name="phone" type="tel" className={inputClass} placeholder="(587) 594-8575" />
        </div>
        <div>
          <label htmlFor="businessType" className="mb-2 block text-sm font-semibold text-navy-900">
            Business Type *
          </label>
          <select id="businessType" name="businessType" required className={inputClass} defaultValue="">
            <option value="" disabled>
              Select your industry
            </option>
            {businessTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-semibold text-navy-900">
          How can we help? *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          className={cn(inputClass, "resize-none")}
          placeholder="e.g. Not enough calls from our website, need online booking..."
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-primary-glow min-h-14 w-full rounded-[var(--radius-button)] bg-accent px-6 py-4 text-base font-semibold text-white transition-all hover:bg-accent-hover disabled:opacity-50 active:scale-[0.99]"
      >
        {loading ? "Sending..." : defaultIntent === "review" ? "Send My Review Request" : "Book My Free Call"}
      </button>

      <p className="text-center text-xs leading-relaxed text-slate-500">
        We respect your privacy. Your information is never shared with third parties.
      </p>
    </form>
  );
}
