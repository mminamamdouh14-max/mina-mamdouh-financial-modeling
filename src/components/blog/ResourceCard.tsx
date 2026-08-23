import { Download } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { LeadMagnetForm } from "@/components/forms/LeadMagnetForm";
import type { ContentItem } from "@/types/article";

export function ResourceCard({ resource }: { resource: ContentItem }) {
  return (
    <Card hover className="flex h-full flex-col">
      <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-gold-50 text-gold-600">
        <Download className="h-5 w-5" strokeWidth={1.75} />
      </span>
      <Badge variant="gray" className="mt-4 w-fit">
        {resource.category}
      </Badge>
      <h3 className="mt-3 text-base font-semibold text-navy-900">
        {resource.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
        {resource.excerpt}
      </p>
      <div className="mt-5">
        <LeadMagnetForm resourceSlug={resource.slug} />
      </div>
    </Card>
  );
}
