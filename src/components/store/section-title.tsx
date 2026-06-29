"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/motion";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  href?: string;
  linkLabel?: string;
  className?: string;
}

export function SectionTitle({
  title,
  subtitle,
  align = "left",
  href,
  linkLabel = "View all",
  className,
}: SectionTitleProps) {
  return (
    <FadeIn
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "text-center",
        className
      )}
    >
      <div
        className={cn(
          "flex flex-col gap-4",
          align === "left" && href && "sm:flex-row sm:items-end sm:justify-between"
        )}
      >
        <div className={cn(align === "center" && "mx-auto")}>
          <h2 className="text-section-title text-foreground">{title}</h2>
          {subtitle && (
            <p className="mt-3 text-muted-foreground text-base md:text-lg max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
        {href && (
          <Link
            href={href}
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors group shrink-0"
          >
            {linkLabel}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </div>
    </FadeIn>
  );
}
