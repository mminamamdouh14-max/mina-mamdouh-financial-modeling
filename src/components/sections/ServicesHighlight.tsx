import {
  LineChart,
  Calculator,
  FileSpreadsheet,
  LayoutDashboard,
  PieChart,
  SlidersHorizontal,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { services } from "@/data/services";

const icons: Record<string, LucideIcon> = {
  "financial-modeling": LineChart,
  "budgeting-forecasting": Calculator,
  "excel-financial-solutions": FileSpreadsheet,
  "financial-dashboards": LayoutDashboard,
  "business-analysis": PieChart,
  "custom-models": SlidersHorizontal,
};

export function ServicesHighlight() {
  return (
    <Section className="bg-gray-50">
      <SectionHeading
        eyebrow="Services"
        title="Financial modeling & analysis, done properly"
        description="Beyond templates — custom modeling, budgeting and reporting work scoped around your business."
      />

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = icons[service.slug] ?? LineChart;
          return (
            <Card key={service.slug} hover className="bg-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-navy-50 text-navy-700">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <h3 className="mt-4 text-base font-semibold text-navy-900">
                {service.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {service.tagline}
              </p>
            </Card>
          );
        })}
      </div>

      <div className="mt-10 flex justify-center">
        <Button href="/services" variant="outline">
          Request a Custom Model
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </Section>
  );
}
