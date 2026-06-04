import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

type CTAGroupProps = {
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  phoneHref?: string;
  phoneLabel?: string;
  layout?: "row" | "stack";
  className?: string;
  size?: "md" | "lg";
};

export function CTAGroup({
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  phoneHref,
  phoneLabel,
  layout = "row",
  className,
  size = "lg",
}: CTAGroupProps) {
  return (
    <div
      className={cn(
        "flex w-full max-w-lg flex-col gap-3 sm:max-w-none",
        layout === "row" && "sm:flex-row sm:items-center sm:justify-center",
        className,
      )}
    >
      <Button href={primaryHref} size={size} fullWidthMobile className="sm:min-w-[220px]">
        {primaryLabel}
      </Button>
      {phoneHref && phoneLabel && (
        <Button href={phoneHref} variant="secondary" size={size} fullWidthMobile className="sm:min-w-[200px]">
          {phoneLabel}
        </Button>
      )}
      {secondaryHref && secondaryLabel && !phoneHref && (
        <Button href={secondaryHref} variant="secondary" size={size} fullWidthMobile>
          {secondaryLabel}
        </Button>
      )}
    </div>
  );
}
