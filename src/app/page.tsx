import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export default function Home() {
  return (
    <>
      <Section className="pt-16">
        <SectionHeading
          eyebrow="Design System — Phase 2 Preview"
          title="Typography, buttons, cards & badges"
          description="This is a temporary preview page to validate the design system before the real homepage is built in Phase 3."
        />

        <div className="mt-12 space-y-4">
          <h1 className="text-5xl font-semibold tracking-tight text-navy-900">
            Heading 1 — Financial Models Built for Better Business Decisions.
          </h1>
          <h2 className="text-3xl font-semibold tracking-tight text-navy-900">
            Heading 2 — Corporate Budget vs Actual Model
          </h2>
          <h3 className="text-xl font-semibold text-navy-900">
            Heading 3 — What You&apos;ll Get
          </h3>
          <p className="max-w-2xl text-base leading-relaxed text-gray-600">
            Body text — Professional Excel templates, financial models,
            dashboards and analytical tools designed to help businesses make
            smarter financial decisions.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Button variant="primary">Primary</Button>
          <Button variant="accent">Explore Financial Models</Button>
          <Button variant="outline">Work With Me</Button>
          <Button variant="ghost">Ghost</Button>
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Badge variant="navy">Budgeting</Badge>
          <Badge variant="gold">Featured</Badge>
          <Badge variant="gray">Excel</Badge>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card hover>
            <Badge variant="navy">Financial Modeling</Badge>
            <h3 className="mt-4 text-lg font-semibold text-navy-900">
              Corporate Budget vs Actual Model
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              Budget vs Actual, Monthly & YTD Analysis, Forecast, Variance
              Analysis and a Management Dashboard.
            </p>
            <div className="mt-6 flex items-center justify-between">
              <span className="text-lg font-semibold text-navy-900">$39</span>
              <Button size="sm" variant="outline">
                View Details
              </Button>
            </div>
          </Card>

          <Card hover>
            <Badge variant="gold">Profitability</Badge>
            <h3 className="mt-4 text-lg font-semibold text-navy-900">
              Break-Even & Profitability Model
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              Fixed & Variable Costs, Contribution Margin, Break-Even Point,
              Scenario Analysis.
            </p>
            <div className="mt-6 flex items-center justify-between">
              <span className="text-lg font-semibold text-navy-900">$19</span>
              <Button size="sm" variant="outline">
                View Details
              </Button>
            </div>
          </Card>

          <Card hover>
            <Badge variant="gray">Dashboard</Badge>
            <h3 className="mt-4 text-lg font-semibold text-navy-900">
              Financial Dashboard
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              Revenue, Cost, Profit, Margin, KPIs, Trends & Management
              Reporting.
            </p>
            <div className="mt-6 flex items-center justify-between">
              <span className="text-lg font-semibold text-navy-900">$79</span>
              <Button size="sm" variant="outline">
                View Details
              </Button>
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
}
