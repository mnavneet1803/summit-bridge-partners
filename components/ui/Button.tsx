import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "white";
type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-white btn-primary-glow hover:bg-accent-hover focus-visible:ring-accent active:scale-[0.98]",
  secondary:
    "border-2 border-navy-900/90 bg-white text-navy-900 shadow-xs hover:bg-navy-900 hover:text-white hover:border-navy-900 focus-visible:ring-navy-900 active:scale-[0.98]",
  ghost:
    "bg-transparent text-navy-900 hover:bg-slate-100 focus-visible:ring-navy-900",
  white:
    "bg-white text-navy-900 shadow-sm hover:bg-slate-50 focus-visible:ring-white active:scale-[0.98]",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-10 px-5 py-2 text-sm",
  md: "min-h-12 px-7 py-3 text-[0.9375rem]",
  lg: "min-h-14 px-9 py-4 text-base",
};

type ButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
  href?: string;
  type?: "button" | "submit" | "reset";
  fullWidthMobile?: boolean;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> &
  Omit<React.ComponentProps<typeof Link>, "className" | "href" | "type">;

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  href,
  type = "button",
  fullWidthMobile = false,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] font-semibold tracking-tight transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    fullWidthMobile && "w-full sm:w-auto",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  const { onClick, disabled, ...buttonProps } = props as React.ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled} {...buttonProps}>
      {children}
    </button>
  );
}
