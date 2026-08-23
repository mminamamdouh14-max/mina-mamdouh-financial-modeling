import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-gray-200 bg-navy-950">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <Container className="relative py-24 sm:py-28 lg:py-32">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-sm border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.15em] text-gold-400">
              Financial Analyst · Financial Modeling · Excel &amp; Business
              Analysis
            </p>

            <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              Financial Models Built for Better Business Decisions.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-300">
              Professional Excel templates, financial models, dashboards and
              analytical tools designed to help businesses make smarter
              financial decisions.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button href="/products" variant="accent" size="lg">
                Explore Financial Models
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                href="/contact"
                variant="outline"
                size="lg"
                className="border-white/25 text-white hover:bg-white hover:text-navy-950"
              >
                Work With Me
              </Button>
            </div>

            <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
              {[
                ["Excel & Power BI", "Built with tools your team already uses"],
                ["Ready to use", "Structured models, not blank templates"],
                ["Analyst-built", "Grounded in real financial practice"],
              ].map(([term, desc]) => (
                <div key={term}>
                  <dt className="text-sm font-semibold text-white">{term}</dt>
                  <dd className="mt-1 text-xs leading-relaxed text-gray-400">
                    {desc}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}
