import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { getBlogPosts } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { ctas } from "@/lib/constants";
import { ArrowRight } from "@/components/icons";
import { PageHero } from "@/components/marketing/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export const metadata = createMetadata({
  title: "Blog",
  description:
    "Practical growth tips for Edmonton and Alberta business owners — websites, local SEO, automation, and more.",
  path: "/blog/",
});

export default function BlogPage() {
  const posts = getBlogPosts();
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHero
        title="Practical Growth Tips for Business Owners"
        description="No jargon. No fluff. Just actionable advice to help your Edmonton and Alberta business grow."
      />

      <Section>
        <Container>
          {featured && (
            <AnimatedSection>
              <Link href={`/blog/${featured.slug}/`}>
                <Card hover className="mb-12 bg-navy-950 text-white">
                  <Badge variant="accent">Featured</Badge>
                  <h2 className="mt-4 font-display text-2xl font-bold md:text-3xl">{featured.title}</h2>
                  <p className="mt-3 max-w-2xl text-slate-300">{featured.excerpt}</p>
                  <div className="mt-4 flex items-center gap-4 text-sm text-slate-400">
                    <span>{featured.author}</span>
                    <span>·</span>
                    <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                    <span>·</span>
                    <span>{featured.readTime}</span>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1 font-semibold text-accent">
                    Read article
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </span>
                </Card>
              </Link>
            </AnimatedSection>
          )}

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post, index) => (
              <AnimatedSection key={post.slug} delay={index * 0.08}>
                <Link href={`/blog/${post.slug}/`}>
                  <Card hover className="h-full">
                    <Badge>{post.category}</Badge>
                    <h2 className="mt-3 font-display text-lg font-semibold text-navy-900">{post.title}</h2>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-600">{post.excerpt}</p>
                    <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                      <span>·</span>
                      <span>{post.readTime}</span>
                    </div>
                  </Card>
                </Link>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="mt-12 rounded-2xl bg-slate-50 p-8 text-center" delay={0.2}>
            <h2 className="font-display text-xl font-bold text-navy-900">Want Personalized Advice?</h2>
            <p className="mt-2 text-slate-600">Book a free consultation and get recommendations for your business.</p>
            <Button href={ctas.primary.href} className="mt-4">
              {ctas.primary.label}
            </Button>
          </AnimatedSection>
        </Container>
      </Section>
    </>
  );
}
