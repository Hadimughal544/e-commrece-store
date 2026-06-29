"use client";

import { cn } from "@/lib/utils";
import { Container } from "./container";
import { FadeIn } from "@/components/motion";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
  children?: React.ReactNode;
}

export function PageHeader({ title, subtitle, className, children }: PageHeaderProps) {
  return (
    <div className={cn("border-b border-border bg-background", className)}>
      <Container className="py-12 md:py-16 lg:py-20">
        <FadeIn>
          <h1 className="text-section-title">{title}</h1>
          {subtitle && (
            <p className="mt-3 text-muted-foreground text-base md:text-lg max-w-2xl">
              {subtitle}
            </p>
          )}
          {children}
        </FadeIn>
      </Container>
    </div>
  );
}
