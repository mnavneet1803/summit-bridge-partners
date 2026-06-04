import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  theme?: "light" | "dark";
  className?: string;
  titleClassName?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  theme = "light",
  className,
  titleClassName,
}: SectionHeaderProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <div className={cn("max-w-3xl", isCenter && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className={cn("text-eyebrow text-accent", isCenter && "mx-auto")}>{eyebrow}</p>
      )}
      <h2
        className={cn(
          "text-heading-lg font-bold text-balance",
          isDark ? "text-white" : "text-navy-900",
          eyebrow && "mt-3",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-body-lg text-pretty",
            isDark ? "text-slate-400" : "text-slate-600",
            isCenter && "mx-auto max-w-2xl",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
