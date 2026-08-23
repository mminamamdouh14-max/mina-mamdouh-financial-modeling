import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ArticlesExplorer } from "@/components/blog/ArticlesExplorer";
import { ResourceCard } from "@/components/blog/ResourceCard";
import { articles } from "@/data/articles";
import { freeResources } from "@/data/freeResources";

export const metadata: Metadata = {
  title: "Resources & Free Financial Templates",
  description:
    "Articles on financial analysis, Excel, budgeting and forecasting, plus free downloadable Excel templates and calculators.",
};

export default function ResourcesPage() {
  return (
    <>
      <Section className="bg-gray-50 pt-16">
        <SectionHeading
          eyebrow="Free Resources"
          title="Free Templates & Calculators"
          description="Practical Excel tools to get you started — free to download."
        />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {freeResources.map((resource) => (
            <ResourceCard key={resource.slug} resource={resource} />
          ))}
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeading
          eyebrow="Resources"
          title="Articles on Financial Analysis & Excel"
          description="Practical writing on financial analysis, modeling, Excel and business analysis."
        />
        <div className="mt-10">
          <ArticlesExplorer articles={articles} />
        </div>
      </Section>
    </>
  );
}
