import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    slug: "corporate-budget-vs-actual-model",
    name: "Corporate Budget vs Actual Model",
    category: "Budgeting & Forecasting",
    shortDescription:
      "A complete Budget vs Actual model with monthly, YTD and variance analysis, built for management reporting.",
    description:
      "A ready-to-use Excel model for tracking budget performance across departments and cost centers. It compares planned figures against actuals month by month and cumulatively, flags variances automatically, and rolls everything into a management-ready dashboard — the same structure used for corporate budget control.",
    features: [
      "Budget vs Actual",
      "Monthly Analysis",
      "YTD Analysis",
      "Forecast",
      "Variance Analysis",
      "Management Dashboard",
    ],
    whatsIncluded: [
      "Excel workbook (.xlsx)",
      "Step-by-step user guide",
      "Pre-built management dashboard",
      "Variance & forecast calculations",
      "Editable assumptions sheet",
    ],
    idealFor: [
      "Finance & budget controllers",
      "Business owners tracking departmental spend",
      "FP&A teams reporting to management",
    ],
    benefits: [
      "Spot budget overruns before they become a problem",
      "Replace scattered spreadsheets with one consistent structure",
      "Walk into management meetings with a ready-made dashboard",
    ],
    requirements: [
      "Microsoft Excel 2016 or later (or Microsoft 365)",
      "Basic familiarity with entering figures into Excel",
    ],
    faqs: [
      {
        question: "Do I need advanced Excel skills to use this?",
        answer:
          "No. The model is built with clear input cells and a guide that walks you through entering your budget and actuals.",
      },
      {
        question: "Can I customize the categories and cost centers?",
        answer:
          "Yes. The structure is fully editable — add, rename, or remove line items and cost centers to match your business.",
      },
      {
        question: "Which Excel version does this work with?",
        answer: "Excel 2016 and later, and Microsoft 365.",
      },
    ],
    price: 39,
    previewImages: [],
    featured: true,
  },
  {
    slug: "break-even-profitability-model",
    name: "Break-Even & Profitability Model",
    category: "Profitability Analysis",
    shortDescription:
      "Calculate your break-even point, contribution margin and profitability under multiple scenarios.",
    description:
      "A focused Excel model for understanding the economics of a product, service or business line. Enter your fixed costs, variable costs and pricing, and the model calculates contribution margin, break-even units and revenue, then lets you stress-test profitability across different scenarios.",
    features: [
      "Fixed Costs",
      "Variable Costs",
      "Contribution Margin",
      "Break-Even Point",
      "Profitability Analysis",
      "Scenario Analysis",
    ],
    whatsIncluded: [
      "Excel workbook (.xlsx)",
      "User guide",
      "Break-even chart",
      "Scenario comparison sheet",
    ],
    idealFor: [
      "Startups validating pricing",
      "Small business owners",
      "Product managers evaluating new launches",
    ],
    benefits: [
      "Know exactly how many units or how much revenue you need to break even",
      "Test pricing and cost changes before committing to them",
      "Present profitability clearly to partners or investors",
    ],
    requirements: [
      "Microsoft Excel 2016 or later (or Microsoft 365)",
      "Your fixed and variable cost figures",
    ],
    faqs: [
      {
        question: "Can I model more than one product at once?",
        answer:
          "Yes. The template includes a multi-product layout so you can compare break-even points side by side.",
      },
      {
        question: "Does it handle mixed cost structures?",
        answer:
          "Yes — you can split semi-variable costs into their fixed and variable components before running the analysis.",
      },
    ],
    price: 19,
    previewImages: [],
    featured: true,
  },
  {
    slug: "financial-dashboard",
    name: "Financial Dashboard",
    category: "Management Dashboards",
    shortDescription:
      "A management-ready dashboard covering revenue, cost, profit, margin and key financial KPIs.",
    description:
      "A visual, single-page Excel dashboard that turns raw financial data into a management report. Feed it your monthly figures and it produces trend charts, margin analysis and KPI cards, so leadership gets a clear read on performance without digging through spreadsheets.",
    features: [
      "Revenue",
      "Cost",
      "Profit",
      "Margin",
      "KPIs",
      "Trends",
      "Management Reporting",
    ],
    whatsIncluded: [
      "Excel workbook (.xlsx)",
      "Dashboard user guide",
      "KPI card layout",
      "Trend & margin charts",
    ],
    idealFor: [
      "Business owners wanting a monthly snapshot",
      "Finance teams reporting to stakeholders",
      "Operations managers tracking margins",
    ],
    benefits: [
      "See revenue, cost and margin trends at a glance",
      "Cut the time spent building reports from scratch each month",
      "Give stakeholders a consistent, professional report format",
    ],
    requirements: [
      "Microsoft Excel 2016 or later (or Microsoft 365)",
      "Monthly financial figures to input",
    ],
    faqs: [
      {
        question: "Is this linked to my accounting system?",
        answer:
          "No — it's a standalone Excel dashboard. You paste in figures from your accounting export and it updates automatically.",
      },
      {
        question: "Can I change the KPIs shown?",
        answer:
          "Yes, the KPI cards and charts pull from a structured data sheet, so you can swap in the metrics that matter to your business.",
      },
    ],
    price: 79,
    previewImages: [],
    featured: true,
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured);
}
