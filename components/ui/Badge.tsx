import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "accent" | "outline";
};

export function Badge({ children, className, variant = "default" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide",
        variant === "default" && "bg-slate-100 text-slate-600 ring-1 ring-border/50",
        variant === "accent" && "bg-accent-light text-accent ring-1 ring-accent/15",
        variant === "outline" && "border border-border bg-white/80 text-slate-600 backdrop-blur-sm",
        className,
      )}
    >
      {children}
    </span>
  );
}
