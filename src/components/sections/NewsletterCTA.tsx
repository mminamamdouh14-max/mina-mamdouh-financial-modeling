import { Container } from "@/components/ui/Container";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

export function NewsletterCTA() {
  return (
    <section className="bg-navy-900 py-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              Newsletter
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Get Financial Modeling Resources
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-300">
              Receive practical Excel templates, financial analysis tips and
              new financial models.
            </p>
          </div>

          <NewsletterForm />
        </div>
      </Container>
    </section>
  );
}
