import type { Service } from "@/types/service";

export const services: Service[] = [
  {
    slug: "financial-modeling",
    name: "Financial Modeling",
    tagline: "Custom financial models designed around your business.",
    description:
      "Purpose-built financial models — from three-statement models to project and investment models — structured around how your business actually operates.",
    deliverables: [
      "Fully structured Excel model",
      "Documented assumptions & logic",
      "Scenario and sensitivity analysis",
    ],
    idealFor: [
      "Businesses raising investment or planning expansion",
      "Owners who need a model to base decisions on",
    ],
  },
  {
    slug: "budgeting-forecasting",
    name: "Budgeting & Forecasting",
    tagline: "Budget, Actual, Forecast and Variance Analysis models.",
    description:
      "A structured budgeting and forecasting system that compares planned vs actual performance and keeps forecasts updated as the year progresses.",
    deliverables: [
      "Annual budget structure",
      "Rolling forecast model",
      "Variance analysis reporting",
    ],
    idealFor: [
      "Finance teams running annual budget cycles",
      "Businesses without a formal forecasting process",
    ],
  },
  {
    slug: "excel-financial-solutions",
    name: "Excel Financial Solutions",
    tagline: "Advanced Excel-based tools and management reporting systems.",
    description:
      "Advanced Excel builds — automated reporting packs, calculators, and management tools — for teams that live in spreadsheets and need them to work harder.",
    deliverables: [
      "Advanced formulas & automation",
      "Management reporting templates",
      "Clean, documented workbook structure",
    ],
    idealFor: [
      "Teams with manual, error-prone spreadsheet processes",
      "Businesses wanting a reporting pack without new software",
    ],
  },
  {
    slug: "financial-dashboards",
    name: "Financial Dashboards",
    tagline: "Management dashboards using Excel / Power BI.",
    description:
      "Visual dashboards that turn financial data into a management-ready report — built in Excel or Power BI depending on your existing systems.",
    deliverables: [
      "KPI dashboard design",
      "Trend & variance visualizations",
      "Update-ready data structure",
    ],
    idealFor: [
      "Leadership teams that need a monthly performance snapshot",
      "Businesses moving from static reports to dashboards",
    ],
  },
  {
    slug: "business-analysis",
    name: "Business Analysis",
    tagline: "Profitability, Break-Even, Margin, KPI and financial analysis.",
    description:
      "Focused analysis to answer a specific business question — pricing, profitability, break-even, or which KPIs actually matter for your operation.",
    deliverables: [
      "Written analysis & findings",
      "Supporting Excel workbook",
      "Clear recommendations",
    ],
    idealFor: [
      "Owners evaluating pricing or new products",
      "Teams needing an outside financial perspective",
    ],
  },
  {
    slug: "custom-models",
    name: "Custom Models",
    tagline: "Fully customized financial models based on your requirements.",
    description:
      "For requirements that don't fit a template — a fully custom-built model scoped around your specific business, industry and reporting needs.",
    deliverables: [
      "Requirements & scope discussion",
      "Custom-built Excel model",
      "Walkthrough & documentation",
    ],
    idealFor: [
      "Businesses with non-standard modeling needs",
      "Teams that have outgrown generic templates",
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
