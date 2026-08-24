import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ContactForm } from "@/components/forms/ContactForm";
import { getProductBySlug } from "@/data/products";
import { getServiceBySlug } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";
import { LinkedinIcon } from "@/components/icons/LinkedinIcon";
import { WhatsappIcon } from "@/components/icons/WhatsappIcon";
import { whatsappLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch to request a custom financial model, ask about a product, or discuss a financial analysis project.",
};

type Props = {
  searchParams: Promise<{ product?: string; service?: string }>;
};

export default async function ContactPage({ searchParams }: Props) {
  const params = await searchParams;

  let initialMessage: string | undefined;
  if (params.product) {
    const product = getProductBySlug(params.product);
    if (product) {
      initialMessage = `Hi, I'd like to buy "${product.name}" (${product.category}).`;
    }
  } else if (params.service) {
    const service = getServiceBySlug(params.service);
    if (service) {
      initialMessage = `Hi, I'd like to request a custom quote for "${service.name}".`;
    }
  }

  return (
    <Section className="pt-16">
      <SectionHeading
        eyebrow="Contact"
        title="Let's Talk About Your Financial Model"
        description="Have a product question, want a custom model, or just want to say hello — send a message below."
      />

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <ContactForm initialMessage={initialMessage} />

        <div className="space-y-4">
          <a
            href={whatsappLink(siteConfig.whatsapp, initialMessage)}
            target="_blank"
            rel="noreferrer noopener"
            className="flex items-center gap-3 rounded-sm border border-gray-200 p-4 text-sm text-gray-700 transition-colors hover:border-navy-300"
          >
            <WhatsappIcon className="h-4 w-4 text-navy-700" />
            Chat on WhatsApp
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="flex items-center gap-3 rounded-sm border border-gray-200 p-4 text-sm text-gray-700 transition-colors hover:border-navy-300"
          >
            <Mail className="h-4 w-4 text-navy-700" />
            {siteConfig.email}
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="flex items-center gap-3 rounded-sm border border-gray-200 p-4 text-sm text-gray-700 transition-colors hover:border-navy-300"
          >
            <LinkedinIcon className="h-4 w-4 text-navy-700" />
            Connect on LinkedIn
          </a>
        </div>
      </div>
    </Section>
  );
}
