import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Section className="py-32 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-700">
        404
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
        Page not found
      </h1>
      <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-gray-600">
        The page you&apos;re looking for doesn&apos;t exist or may have been
        moved.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Button href="/" variant="primary">
          Back to Home
        </Button>
        <Button href="/products" variant="outline">
          Explore Financial Models
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </Section>
  );
}
