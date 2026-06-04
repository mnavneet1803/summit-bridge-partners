import { cn } from "@/lib/utils";

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
  variant?: "default" | "muted" | "dark";
  spacing?: "default" | "compact" | "loose";
};

const variants = {
  default: "bg-white",
  muted: "gradient-muted",
  dark: "bg-navy-950 text-white",
};

const spacing = {
  compact: "py-14 md:py-20",
  default: "py-20 md:py-28 lg:py-32",
  loose: "py-24 md:py-32 lg:py-40",
};

export function Section({
  children,
  className,
  id,
  variant = "default",
  spacing: spacingProp = "default",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(spacing[spacingProp], variants[variant], className)}
    >
      {children}
    </section>
  );
}
