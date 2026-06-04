import { ctas } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center py-32">
      <Container>
        <div className="mx-auto max-w-lg text-center">
          <p className="font-display text-6xl font-bold text-accent">404</p>
          <h1 className="mt-4 font-display text-3xl font-bold text-navy-900">Page Not Found</h1>
          <p className="mt-4 text-slate-600">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button href="/">Go Home</Button>
            <Button href={ctas.primary.href} variant="secondary">
              {ctas.primary.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
