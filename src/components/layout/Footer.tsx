import Link from "next/link";
import { Mail, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/siteConfig";
import { LinkedinIcon } from "@/components/icons/LinkedinIcon";
import { WhatsappIcon } from "@/components/icons/WhatsappIcon";
import { whatsappLink } from "@/lib/utils";

const columns = [
  {
    heading: "Products",
    links: [
      { label: "Corporate Budget vs Actual", href: "/products" },
      { label: "Break-Even & Profitability", href: "/products" },
      { label: "Financial Dashboard", href: "/products" },
      { label: "All Products", href: "/products" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Financial Modeling", href: "/services" },
      { label: "Budgeting & Forecasting", href: "/services" },
      { label: "Financial Dashboards", href: "/services" },
      { label: "Custom Models", href: "/services" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Resources", href: "/resources" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-navy-950 text-gray-300">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Link href="/" className="flex items-center gap-2 text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-gold-500 text-navy-950">
                <TrendingUp className="h-4.5 w-4.5" strokeWidth={2.25} />
              </span>
              <span className="text-base font-semibold tracking-tight">
                {siteConfig.shortTitle}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-400">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href={whatsappLink(siteConfig.whatsapp)}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/10 text-gray-300 transition-colors hover:border-gold-500 hover:text-gold-400"
              >
                <WhatsappIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/10 text-gray-300 transition-colors hover:border-gold-500 hover:text-gold-400"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/10 text-gray-300 transition-colors hover:border-gold-500 hover:text-gold-400"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-500">
                {col.heading}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-sm text-gray-500 sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            {siteConfig.footerLinks.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
