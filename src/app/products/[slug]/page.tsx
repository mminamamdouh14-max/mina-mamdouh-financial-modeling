import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, FileSpreadsheet, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FaqAccordion } from "@/components/products/FaqAccordion";
import { ProductCard } from "@/components/products/ProductCard";
import { products, getProductBySlug } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/data/siteConfig";
import { WhatsappIcon } from "@/components/icons/WhatsappIcon";
import { whatsappLink } from "@/lib/utils";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const buyHref = product.purchaseUrl ?? `/contact?product=${product.slug}`;
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 2);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.shortDescription,
          category: product.category,
          url: `${siteConfig.url}/products/${product.slug}`,
          brand: { "@type": "Brand", name: siteConfig.name },
          offers: {
            "@type": "Offer",
            price: product.price,
            priceCurrency: product.currency ?? "USD",
            availability: "https://schema.org/InStock",
            url: `${siteConfig.url}/products/${product.slug}`,
          },
        }}
      />
      <section className="border-b border-gray-200 bg-gray-50">
        <Container className="py-16 sm:py-20">
          <p className="text-xs text-gray-500">
            <Link href="/products" className="hover:text-navy-900">
              Products
            </Link>{" "}
            / {product.category}
          </p>

          <div className="mt-6 grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Badge variant="navy">{product.category}</Badge>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-600">
                {product.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <span className="text-3xl font-semibold text-navy-900">
                  {formatPrice(product.price)}
                </span>
                <Button href={buyHref} variant="accent" size="lg" id="buy">
                  Buy Now
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  href={whatsappLink(
                    siteConfig.whatsapp,
                    `Hi, I'd like to buy "${product.name}" (${product.category}).`
                  )}
                  target="_blank"
                  rel="noreferrer noopener"
                  variant="outline"
                  size="lg"
                >
                  <WhatsappIcon className="h-4 w-4" />
                  Chat on WhatsApp
                </Button>
                <Button href="#features" variant="ghost" size="lg">
                  See Features
                </Button>
              </div>
            </div>

            <div className="rounded-sm border border-gray-200 bg-white p-8">
              <div className="flex aspect-[4/3] items-center justify-center rounded-sm bg-navy-50">
                <FileSpreadsheet
                  className="h-16 w-16 text-navy-300"
                  strokeWidth={1.25}
                />
              </div>
              <p className="mt-3 text-center text-xs text-gray-400">
                Product preview screenshot placeholder
              </p>
            </div>
          </div>
        </Container>
      </section>

      <Section id="features" className="bg-white">
        <SectionHeading title="Key Features" />
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {product.features.map((feature) => (
            <div
              key={feature}
              className="flex items-start gap-3 rounded-sm border border-gray-200 p-4"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
              <span className="text-sm text-gray-700">{feature}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-gray-50">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-navy-900">
              What You&apos;ll Get
            </h2>
            <ul className="mt-5 space-y-3">
              {product.whatsIncluded.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-gray-700"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-navy-900">
              Who Is This For?
            </h2>
            <ul className="mt-5 space-y-3">
              {product.idealFor.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-gray-700"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-navy-900">
              Benefits
            </h2>
            <ul className="mt-5 space-y-3">
              {product.benefits.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-gray-700"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-navy-900">
              Requirements
            </h2>
            <ul className="mt-5 space-y-3">
              {product.requirements.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-gray-700"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section className="bg-gray-50">
        <SectionHeading title="Frequently Asked Questions" />
        <div className="mt-8 max-w-3xl">
          <FaqAccordion faqs={product.faqs} />
        </div>
      </Section>

      <Section className="bg-white">
        <Card className="flex flex-col items-start justify-between gap-6 border-navy-200 bg-navy-50 p-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-gray-600">Ready to get started?</p>
            <p className="mt-1 text-2xl font-semibold text-navy-900">
              {product.name} — {formatPrice(product.price)}
            </p>
          </div>
          <Button href={buyHref} variant="accent" size="lg">
            Buy Now
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Card>
      </Section>

      {related.length > 0 && (
        <Section className="bg-gray-50">
          <SectionHeading title="You Might Also Need" />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
