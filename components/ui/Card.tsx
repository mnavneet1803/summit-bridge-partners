import { cn } from "@/lib/utils";

type CardProps = {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  id?: string;
  variant?: "default" | "muted" | "outline";
  padding?: "default" | "lg" | "sm";
};

const paddingStyles = {
  sm: "p-5 md:p-6",
  default: "p-6 md:p-8",
  lg: "p-8 md:p-10",
};

const variantStyles = {
  default: "surface-card",
  muted: "rounded-[var(--radius-card)] border border-border/50 bg-slate-50/50 shadow-none",
  outline: "rounded-[var(--radius-card)] border-2 border-border/80 bg-white shadow-none",
};

export function Card({
  children,
  className,
  hover = false,
  id,
  variant = "default",
  padding = "default",
}: CardProps) {
  return (
    <div
      id={id}
      className={cn(
        variantStyles[variant],
        paddingStyles[padding],
        hover && "surface-card-interactive cursor-default",
        className,
      )}
    >
      {children}
    </div>
  );
}
