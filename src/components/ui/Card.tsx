import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
  hover = false,
}: {
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-sm border border-gray-200 bg-white p-6",
        hover &&
          "transition-all duration-200 hover:-translate-y-0.5 hover:border-navy-300 hover:shadow-[0_8px_24px_-12px_rgba(11,27,51,0.25)]",
        className
      )}
    >
      {children}
    </div>
  );
}
