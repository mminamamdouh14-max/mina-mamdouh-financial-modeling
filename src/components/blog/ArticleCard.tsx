import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import type { ContentItem } from "@/types/article";

export function ArticleCard({ article }: { article: ContentItem }) {
  return (
    <Card hover className="flex h-full flex-col">
      <div className="flex items-center justify-between">
        <Badge variant="navy">{article.category}</Badge>
        <span className="text-xs text-gray-400">
          {formatDate(article.date)}
        </span>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-navy-900">
        {article.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
        {article.excerpt}
      </p>
      <Link
        href={`/resources/${article.slug}`}
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-navy-900 hover:text-gold-600"
      >
        Read More
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </Card>
  );
}
