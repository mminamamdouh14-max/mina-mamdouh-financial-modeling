import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/siteConfig";

const expertise = [
  "Financial Analysis",
  "Financial Modeling",
  "Excel",
  "Power BI",
  "Budgeting & Forecasting",
  "Management Reporting",
];

export function AboutPreview() {
  return (
    <Section className="bg-white">
      <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative mx-auto w-full max-w-sm">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-gray-200 bg-navy-50">
            <Image
              src="/images/mina-mamdouh.jpg"
              alt={siteConfig.name}
              fill
              sizes="(min-width: 1024px) 384px, 90vw"
              className="object-cover object-top"
            />
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
            About
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
            A financial analyst focused on decisions, not just spreadsheets
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-600">
            {siteConfig.name} builds financial models, budgets and dashboards
            that give businesses a clear, reliable view of their numbers —
            work grounded in day-to-day financial analysis, not generic
            templates.
          </p>

          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {expertise.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-gray-700"
              >
                <Check className="h-4 w-4 shrink-0 text-gold-600" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Button href="/about" variant="outline">
              More About Me
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
