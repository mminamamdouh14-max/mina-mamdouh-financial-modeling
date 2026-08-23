import { Check } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types/product";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card hover className="flex h-full flex-col">
      <Badge variant="navy">{product.category}</Badge>

      <h3 className="mt-4 text-lg font-semibold text-navy-900">
        {product.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">
        {product.shortDescription}
      </p>

      <ul className="mt-4 space-y-1.5">
        {product.features.slice(0, 4).map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2 text-sm text-gray-600"
          >
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600" />
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-3 border-t border-gray-100 pt-5">
        <span className="text-xl font-semibold text-navy-900">
          {formatPrice(product.price)}
        </span>
        <div className="flex gap-2">
          <Button
            href={`/products/${product.slug}`}
            size="sm"
            variant="outline"
            className="flex-1"
          >
            View Details
          </Button>
          <Button
            href={`/products/${product.slug}#buy`}
            size="sm"
            variant="accent"
            className="flex-1"
          >
            Buy Now
          </Button>
        </div>
      </div>
    </Card>
  );
}
