import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ProductsExplorer } from "@/components/products/ProductsExplorer";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Financial Models & Excel Templates",
  description:
    "Browse professional Excel financial models, budgeting templates and management dashboards built for real business decisions.",
};

export default function ProductsPage() {
  return (
    <Section className="pt-16">
      <SectionHeading
        eyebrow="Financial Models"
        title="Financial Models & Excel Templates"
        description="Structured, ready-to-use Excel models covering budgeting, profitability and management reporting."
      />
      <div className="mt-12">
        <ProductsExplorer products={products} />
      </div>
    </Section>
  );
}
