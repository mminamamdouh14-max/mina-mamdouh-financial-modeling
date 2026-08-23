import type { ContentItem } from "@/types/article";

export const articles: ContentItem[] = [
  {
    slug: "5-common-budget-vs-actual-analysis-mistakes",
    type: "article",
    title: "5 Common Budget vs Actual Analysis Mistakes",
    category: "Budgeting",
    date: "2026-06-12",
    excerpt:
      "The recurring errors that quietly distort Budget vs Actual reports — and how to structure your model to avoid them.",
    content: [
      "Budget vs Actual analysis is one of the most common financial reports businesses run — and one of the easiest to get subtly wrong. Small structural mistakes compound over a full year and end up misleading the people relying on the report.",
      "1. Mixing cash and accrual figures. Comparing an accrual-based budget to cash-based actuals (or vice versa) creates variances that have nothing to do with performance.",
      "2. Not separating one-off items from recurring ones. A single large one-time cost can make a whole department look like it's over budget when the underlying run-rate is fine.",
      "3. Ignoring phasing. An annual budget spread evenly across twelve months rarely matches how the business actually spends — seasonal costs need seasonal budgets.",
      "4. No variance threshold. Flagging every variance, no matter how small, buries the variances that actually matter under noise.",
      "5. Treating the report as a scorecard instead of a diagnostic. The most useful Budget vs Actual reports explain why a variance happened, not just that it happened.",
    ],
  },
  {
    slug: "how-to-calculate-break-even-point-in-excel",
    type: "article",
    title: "How to Calculate Break-Even Point in Excel",
    category: "Excel",
    date: "2026-05-28",
    excerpt:
      "A practical walkthrough of building a break-even calculation in Excel, from fixed and variable costs to the final chart.",
    content: [
      "Break-even analysis answers a simple but important question: how much do you need to sell before you stop losing money?",
      "Start by separating your costs into fixed costs (rent, salaries, insurance — costs that don't change with volume) and variable costs (materials, direct labor — costs that scale with each unit sold).",
      "Contribution margin per unit is your selling price minus your variable cost per unit. This is the amount each sale contributes toward covering fixed costs.",
      "Break-even units = Fixed Costs ÷ Contribution Margin per Unit. Break-even revenue = Break-even units × Selling Price.",
      "In Excel, build this as a small assumptions table (price, variable cost, fixed costs) feeding a single formula, then chart total revenue against total cost across a range of unit volumes — the point where the lines cross is your break-even point.",
    ],
  },
  {
    slug: "budget-vs-forecast-whats-the-difference",
    type: "article",
    title: "Budget vs Forecast: What's the Difference?",
    category: "Financial Analysis",
    date: "2026-05-10",
    excerpt:
      "Budgets and forecasts get used interchangeably, but they serve different purposes. Here's how to tell them apart.",
    content: [
      "A budget is a fixed financial plan, set once for a period (usually a year) and used as the benchmark you measure performance against.",
      "A forecast is a living estimate, updated regularly as new information comes in, that reflects where the business is actually heading — not where you originally planned for it to go.",
      "The confusion usually comes from using one model for both jobs. A well-structured finance function keeps the original budget untouched for comparison, while running a separate rolling forecast that updates monthly or quarterly.",
      "In practice: budget answers 'what did we commit to?', forecast answers 'what does the rest of the year actually look like now?'.",
    ],
  },
  {
    slug: "financial-kpis-every-business-should-track",
    type: "article",
    title: "Financial KPIs Every Business Should Track",
    category: "Business Analysis",
    date: "2026-04-22",
    excerpt:
      "A short list of the financial KPIs that actually drive decisions, instead of just filling up a dashboard.",
    content: [
      "Gross margin — revenue minus cost of goods sold, as a percentage of revenue. Tells you how much each sale actually contributes before overhead.",
      "Operating margin — profit after operating expenses, before interest and tax. Shows how efficiently the core business runs.",
      "Cash conversion cycle — how long cash is tied up in operations before it comes back in. Critical for businesses with inventory or long payment terms.",
      "Revenue per employee — a rough but useful efficiency signal, especially when tracked over time rather than compared across industries.",
      "Budget variance — the gap between planned and actual spend, tracked by category rather than as one blended number.",
      "The goal isn't to track every KPI available — it's to track the handful that actually change a decision when they move.",
    ],
  },
];

export function getArticleBySlug(slug: string) {
  return articles.find((a) => a.slug === slug && a.type === "article");
}
