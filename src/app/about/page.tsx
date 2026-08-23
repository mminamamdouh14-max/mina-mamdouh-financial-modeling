import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, GraduationCap, Award, Briefcase } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "About",
  description:
    "Financial analyst specializing in financial modeling, Excel, Power BI, budgeting, forecasting and management reporting.",
};

const expertise = [
  "Financial Analysis",
  "Financial Modeling",
  "Excel",
  "Power BI",
  "Budgeting",
  "Forecasting",
  "Business Analysis",
  "Management Reporting",
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-gray-200 bg-navy-950">
        <Container className="py-20 sm:py-24">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="mx-auto w-full max-w-xs">
              <div className="relative aspect-square w-full overflow-hidden rounded-sm border border-white/10 bg-white/5">
                <Image
                  src="/images/mina-mamdouh.jpg"
                  alt={siteConfig.name}
                  fill
                  sizes="(min-width: 1024px) 320px, 60vw"
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>

            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                About {siteConfig.name}
              </p>
              <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Financial Analyst | Financial Modeling | Excel &amp; Business
                Analysis
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-300">
                {siteConfig.name} is a Senior Financial Analyst &amp; Budget
                Controller working at the intersection of financial analysis
                and Excel-based tooling — building models, budgets and
                dashboards that hold up under real business use, not just in
                a demo.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {expertise.map((item) => (
                  <span
                    key={item}
                    className="rounded-sm border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-gray-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section className="bg-white">
        <SectionHeading
          eyebrow="Background"
          title="Experience, education & certifications"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card>
            <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-navy-50 text-navy-700">
              <Briefcase className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <h3 className="mt-4 text-sm font-semibold text-navy-900">
              Career History
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              Senior Financial Analyst &amp; Budget Controller
            </p>
          </Card>
          <Card>
            <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-navy-50 text-navy-700">
              <Award className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <h3 className="mt-4 text-sm font-semibold text-navy-900">
              Certifications
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              FMVA® — Financial Modeling &amp; Valuation Analyst
              <br />
              FPAP — FP&amp;A Professional
            </p>
          </Card>
          <Card>
            <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-navy-50 text-navy-700">
              <GraduationCap className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <h3 className="mt-4 text-sm font-semibold text-navy-900">
              Education
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              Faculty of Commerce, Cairo University
            </p>
          </Card>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-4 border-t border-gray-200 pt-10">
          <Button href="/contact" variant="primary">
            Work With Me
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button href={siteConfig.linkedin} variant="outline">
            View LinkedIn Profile
          </Button>
        </div>
      </Section>
    </>
  );
}
