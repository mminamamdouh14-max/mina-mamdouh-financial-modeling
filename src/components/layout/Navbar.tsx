"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/data/siteConfig";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
      <Container>
        <nav className="flex h-18 items-center justify-between py-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-navy-900"
            onClick={() => setOpen(false)}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-navy-900 text-white">
              <TrendingUp className="h-4.5 w-4.5" strokeWidth={2.25} />
            </span>
            <span className="text-base font-semibold tracking-tight">
              {siteConfig.shortTitle}
            </span>
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            {siteConfig.nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "text-sm font-medium text-gray-600 transition-colors hover:text-navy-900",
                    active && "text-navy-900"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden lg:block">
            <Button href={siteConfig.navCta.href} size="sm" variant="accent">
              {siteConfig.navCta.label}
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-sm p-2 text-navy-900 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
      </Container>

      {open && (
        <div className="border-t border-gray-200 bg-white lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-sm px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-navy-900"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 px-3">
              <Button
                href={siteConfig.navCta.href}
                variant="accent"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                {siteConfig.navCta.label}
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
