import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms & Conditions for ${siteConfig.name}.`,
};

export default function TermsPage() {
  return (
    <Section className="pt-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight text-navy-900">
          Terms &amp; Conditions
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Last updated: {new Date().toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>

        <div className="mt-10 space-y-6 text-sm leading-relaxed text-gray-700">
          <p>
            These Terms &amp; Conditions govern your use of {siteConfig.url}{" "}
            and any products or services purchased from {siteConfig.name}.
            By using this website or purchasing a product, you agree to these
            terms.
          </p>

          <h2 className="text-lg font-semibold text-navy-900">
            Digital Products
          </h2>
          <p>
            Our products are digital files (such as Excel templates and
            financial models) delivered electronically. Because these are
            digital goods delivered instantly, all sales are final and
            non-refundable except where required by law.
          </p>

          <h2 className="text-lg font-semibold text-navy-900">
            License &amp; Usage
          </h2>
          <p>
            When you purchase a product, you receive a personal,
            non-transferable license to use it for your own business or
            personal purposes. You may not resell, redistribute, or publicly
            share the files themselves.
          </p>

          <h2 className="text-lg font-semibold text-navy-900">
            No Financial Advice
          </h2>
          <p>
            Products and content on this website are educational and
            informational tools. They do not constitute financial,
            investment, tax or legal advice. You are responsible for
            verifying that any model or template is appropriate for your
            specific situation before relying on it.
          </p>

          <h2 className="text-lg font-semibold text-navy-900">
            Custom Services
          </h2>
          <p>
            Custom financial modeling and analysis services are scoped and
            agreed individually. Terms for a specific engagement (deliverables,
            timeline, pricing) will be confirmed separately before work
            begins.
          </p>

          <h2 className="text-lg font-semibold text-navy-900">
            Limitation of Liability
          </h2>
          <p>
            To the maximum extent permitted by law, {siteConfig.name} is not
            liable for any indirect, incidental or consequential damages
            arising from the use of our products, services or website.
          </p>

          <h2 className="text-lg font-semibold text-navy-900">Contact</h2>
          <p>
            Questions about these terms can be sent to {siteConfig.email}.
          </p>

          <p className="rounded-sm border border-gold-200 bg-gold-50 p-4 text-xs text-gold-800">
            This is a general-purpose template and not legal advice. Have it
            reviewed by a lawyer for your jurisdiction before relying on it,
            especially around refund policy and digital product licensing.
          </p>
        </div>
      </div>
    </Section>
  );
}
