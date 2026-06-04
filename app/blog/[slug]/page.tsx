import { notFound } from "next/navigation";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { getBlogPostBySlug, getAllBlogSlugs, getBlogPosts } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { ctas } from "@/lib/constants";
import { PageHero } from "@/components/marketing/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

const blogContent: Record<string, string[]> = {
  "how-local-businesses-get-found-on-google": [
    "If you run a local business in Edmonton or anywhere in Alberta, showing up on Google is one of the highest-impact things you can do. Most of your customers search on their phones before they call, visit, or book — and if you're not visible, they're choosing a competitor.",
    "Start with your Google Business Profile. Make sure your name, address, phone number, and hours are accurate. Add photos of your work, your team, and your location. Respond to every review — positive or negative — within 48 hours.",
    "Your website should clearly state what you do, where you serve, and how to contact you. Each service you offer deserves its own page with local keywords naturally woven in — 'renovation contractor in Edmonton' beats 'our services' every time.",
    "Consistency matters. Your business name, address, and phone number should match everywhere — your website, Google profile, social media, and directories. Google uses this to verify you're a legitimate local business.",
    "Finally, ask happy customers for reviews. Businesses with 20+ recent reviews consistently outrank those with fewer. Make it easy — send a direct link after every completed job.",
  ],
  "signs-your-business-website-needs-an-update": [
    "Your website is often the first impression potential customers have of your business. If it's not working for you, it's actively working against you. Here are five signs it's time for an update.",
    "First: it doesn't work well on phones. Over 60% of local searches happen on mobile. If your site is hard to navigate on a phone, you're losing customers before they even read your services.",
    "Second: you're not getting leads from it. A website should generate quote requests, calls, or bookings. If traffic comes in but nobody contacts you, the design, messaging, or calls-to-action need work.",
    "Third: it looks outdated compared to competitors. Customers judge credibility in seconds. An old design signals an old business — even if your work is excellent.",
    "Fourth: you can't update it yourself. If changing your hours or adding a promotion requires calling a developer, you need a more manageable system.",
    "Fifth: it doesn't show up on Google. A beautiful website nobody finds is a wasted investment. If you're not ranking for local searches, you need SEO-focused improvements.",
  ],
  "automation-tasks-small-businesses-should-automate": [
    "Automation isn't just for big corporations. Small Edmonton and Alberta businesses save hours every week by automating repetitive tasks — often for less than the cost of one part-time employee.",
    "Lead follow-up is the highest-impact automation. When someone fills out a form on your website, an instant email confirmation followed by a personal follow-up sequence keeps you top-of-mind while you're busy with other work.",
    "Appointment reminders reduce no-shows dramatically. A simple email or text reminder 24 hours before an appointment can cut no-shows by 30% or more — that's real revenue recovered.",
    "Invoice and payment reminders save awkward conversations. Automated reminders for overdue invoices mean you spend less time chasing payments and more time serving clients.",
    "Customer onboarding sequences welcome new clients professionally. A series of emails with what to expect, required documents, and helpful resources sets the tone for a great relationship.",
    "Review requests after completed work build your online reputation automatically. Send a review link 24–48 hours after a job is done — when satisfaction is highest.",
    "Social media scheduling keeps your online presence active without daily effort. Batch-create a month of posts in one sitting and schedule them to publish automatically.",
    "Start with one or two automations that address your biggest time drain. Most business owners see ROI within the first month.",
  ],
};

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return createMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${slug}/`,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) notFound();

  const paragraphs = blogContent[slug] ?? [post.excerpt];
  const relatedPosts = getBlogPosts().filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <PageHero badge={post.category} title={post.title} description={post.excerpt}>
        <div className="flex items-center justify-center gap-3 text-sm text-slate-500">
          <span>{post.author}</span>
          <span>·</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>·</span>
          <span>{post.readTime}</span>
        </div>
      </PageHero>

      <Section>
        <Container size="narrow">
          <article className="prose prose-slate max-w-none">
            {paragraphs.map((paragraph, index) => (
              <div key={index}>
                <p className="mb-6 leading-relaxed text-slate-600">{paragraph}</p>
                {index === 1 && (
                  <Card className="my-8 border-accent/20 bg-accent-light">
                    <p className="font-display font-semibold text-navy-900">
                      Want help implementing this for your business?
                    </p>
                    <p className="mt-2 text-sm text-slate-600">
                      Book a free consultation and we&apos;ll discuss what makes sense for you.
                    </p>
                    <Button href={ctas.primary.href} className="mt-4" size="sm">
                      {ctas.primary.label}
                    </Button>
                  </Card>
                )}
              </div>
            ))}
          </article>

          {relatedPosts.length > 0 && (
            <div className="mt-16 border-t border-border pt-12">
              <h2 className="font-display text-xl font-bold text-navy-900">Related Articles</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {relatedPosts.map((related) => (
                  <Link key={related.slug} href={`/blog/${related.slug}/`}>
                    <Card hover>
                      <Badge>{related.category}</Badge>
                      <h3 className="mt-2 font-display font-semibold text-navy-900">{related.title}</h3>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
