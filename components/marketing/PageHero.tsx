import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";

type PageHeroProps = {
  badge?: string;
  title: string;
  description: string;
  children?: React.ReactNode;
};

export function PageHero({ badge, title, description, children }: PageHeroProps) {
  return (
    <section className="gradient-hero border-b border-border/60 pt-32 pb-16 md:pt-40 md:pb-20">
      <Container size="narrow">
        <div className="mx-auto text-center">
          {badge && (
            <Badge variant="outline" className="mb-6">
              {badge}
            </Badge>
          )}
          <h1 className="text-display-lg font-bold text-navy-900 text-balance">{title}</h1>
          <p className="text-lead mx-auto mt-6 text-pretty">{description}</p>
          {children && <div className="mt-10 flex flex-col items-center gap-3">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
