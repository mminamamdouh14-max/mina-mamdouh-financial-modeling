import { cn } from "@/lib/utils";

const variants = {
  navy: "bg-navy-50 text-navy-700",
  gold: "bg-gold-50 text-gold-700",
  gray: "bg-gray-100 text-gray-700",
};

export function Badge({
  children,
  variant = "navy",
  className,
}: {
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm px-2.5 py-1 text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
