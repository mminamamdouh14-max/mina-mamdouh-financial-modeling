export const siteConfig = {
  name: "Mina Mamdouh",
  title: "Financial Analyst | Financial Modeling | Excel & Business Analysis",
  shortTitle: "Mina Mamdouh",
  description:
    "Professional Excel templates, financial models, dashboards and analytical tools designed to help businesses make smarter financial decisions.",
  url: "https://mina-mamdouh-financial-modeling.vercel.app",
  email: "mmina.mamdouh14@gmail.com",
  linkedin: "https://www.linkedin.com/in/mina-mamdouh-fmva-a2362326b",
  whatsapp: "201284426631",
  keywords: [
    "Financial Modeling",
    "Excel Financial Models",
    "Financial Analysis",
    "Budgeting Models",
    "Break-Even Analysis",
    "Excel Templates",
    "Financial Dashboard",
    "Business Analysis",
  ],
  nav: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Services", href: "/services" },
    { label: "Resources", href: "/resources" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  navCta: { label: "Explore Models", href: "/products" },
  footerLinks: {
    company: [
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Contact", href: "/contact" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
  },
};

export type SiteConfig = typeof siteConfig;
