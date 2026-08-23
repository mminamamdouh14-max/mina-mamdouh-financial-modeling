import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { NewsletterCTA } from "@/components/sections/NewsletterCTA";
import { articles, getArticleBySlug } from "@/data/articles";
import { formatDate } from "@/lib/utils";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/data/siteConfig";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: { title: article.title, description: article.excerpt },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) notFound();

  const related = articles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.excerpt,
          datePublished: article.date,
          author: { "@type": "Person", name: siteConfig.name },
          url: `${siteConfig.url}/resources/${article.slug}`,
        }}
      />
      <section className="border-b border-gray-200 bg-gray-50">
        <Container className="py-16">
          <Link
            href="/resources"
            className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-navy-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Resources
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <Badge variant="navy">{article.category}</Badge>
            <span className="text-xs text-gray-500">
              {formatDate(article.date)}
            </span>
          </div>

          <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
            {article.excerpt}
          </p>
        </Container>
      </section>

      <Section className="bg-white">
        <div className="mx-auto max-w-2xl space-y-5">
          {article.content?.map((paragraph, i) => (
            <p key={i} className="text-base leading-relaxed text-gray-700">
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      {related.length > 0 && (
        <Section className="bg-gray-50">
          <SectionHeading title="More Resources" />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </Section>
      )}

      <NewsletterCTA />
    </>
  );
}
