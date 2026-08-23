import { Hero } from "@/components/sections/Hero";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { ServicesHighlight } from "@/components/sections/ServicesHighlight";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { NewsletterCTA } from "@/components/sections/NewsletterCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <ServicesHighlight />
      <AboutPreview />
      <NewsletterCTA />
    </>
  );
}
