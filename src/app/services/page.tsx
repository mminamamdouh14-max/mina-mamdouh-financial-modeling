import type { Metadata } from "next";
import {
  LineChart,
  Calculator,
  FileSpreadsheet,
  LayoutDashboard,
  PieChart,
  SlidersHorizontal,
  Check,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Financial Modeling & Analysis Services",
  description:
    "Financial modeling, budgeting & forecasting, Excel financial solutions, dashboards, business analysis and custom models.",
};

const icons: Record<string, LucideIcon> = {
  "financial-modeling": LineChart,
  "budgeting-forecasting": Calculator,
  "excel-financial-solutions": FileSpreadsheet,
  "financial-dashboards": LayoutDashboard,
  "business-analysis": PieChart,
  "custom-models": SlidersHorizontal,
};

export default function ServicesPage() {
  return (
    <>
      <Section className="pt-16">
        <SectionHeading
          eyebrow="Services"
          title="Financial Modeling & Analysis Services"
          description="Work scoped around your business — from a single analysis to a fully custom financial model."
        />
      </Section>

      <div className="pb-20">
        {services.map((service, index) => {
          const Icon = icons[service.slug] ?? LineChart;
          return (
            <section
              key={service.slug}
              id={service.slug}
              className={index % 2 === 1 ? "bg-gray-50" : "bg-white"}
            >
              <Section className="py-14 sm:py-16">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr]">
                  <div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-navy-900 text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <h2 className="mt-5 text-2xl font-semibold tracking-tight text-navy-900">
                      {service.name}
                    </h2>
                    <p className="mt-2 text-sm font-medium text-gold-600">
                      {service.tagline}
                    </p>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-600">
                      {service.description}
                    </p>
                    <div className="mt-6">
                      <Button
                        href={`/contact?service=${service.slug}`}
                        variant="accent"
                      >
                        Request a Custom Model
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Card>
                      <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                        Deliverables
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-gray-700"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </Card>
                    <Card>
                      <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                        Ideal Customer
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {service.idealFor.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-gray-700"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </div>
                </div>
              </Section>
            </section>
          );
        })}
      </div>
    </>
  );
}
