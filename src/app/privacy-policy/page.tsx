import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <Section className="pt-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight text-navy-900">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Last updated: {new Date().toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>

        <div className="prose-content mt-10 space-y-6 text-sm leading-relaxed text-gray-700">
          <p>
            This Privacy Policy explains how {siteConfig.name} (&quot;we&quot;,
            &quot;us&quot;) collects, uses and protects information when you
            visit {siteConfig.url} or purchase a product or service from us.
          </p>

          <h2 className="text-lg font-semibold text-navy-900">
            Information We Collect
          </h2>
          <p>
            We collect information you provide directly, such as your name
            and email address when you subscribe to our newsletter, request a
            custom model, download a free resource, or contact us. We may
            also collect basic usage data (such as pages visited) through
            standard analytics tools.
          </p>

          <h2 className="text-lg font-semibold text-navy-900">
            How We Use Information
          </h2>
          <p>
            We use the information we collect to deliver products and
            services you request, respond to inquiries, send newsletters and
            resources you&apos;ve opted into, and improve this website.
          </p>

          <h2 className="text-lg font-semibold text-navy-900">
            Payment Information
          </h2>
          <p>
            Purchases are processed by a third-party payment provider. We do
            not store your payment card details on our servers.
          </p>

          <h2 className="text-lg font-semibold text-navy-900">
            Sharing of Information
          </h2>
          <p>
            We do not sell your personal information. We may share
            information with service providers who help us operate this
            website (such as email delivery or payment processing), solely
            for that purpose.
          </p>

          <h2 className="text-lg font-semibold text-navy-900">Your Choices</h2>
          <p>
            You can unsubscribe from newsletter emails at any time using the
            link included in each email, or by contacting us directly at{" "}
            {siteConfig.email}.
          </p>

          <h2 className="text-lg font-semibold text-navy-900">Contact</h2>
          <p>
            If you have questions about this Privacy Policy, contact us at{" "}
            {siteConfig.email}.
          </p>

          <p className="rounded-sm border border-gold-200 bg-gold-50 p-4 text-xs text-gold-800">
            This is a general-purpose template and not legal advice. Have it
            reviewed by a lawyer for your jurisdiction before relying on it,
            especially once you begin processing payments and personal data
            at scale.
          </p>
        </div>
      </div>
    </Section>
  );
}
