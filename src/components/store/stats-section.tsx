"use client";

import { FadeIn } from "@/components/motion";

const stats = [
  { value: "10K+", label: "Happy customers" },
  { value: "500+", label: "Curated pieces" },
  { value: "50+", label: "Categories" },
  { value: "4.9", label: "Average rating" },
];

export function StatsSection() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
      {stats.map((stat, i) => (
        <FadeIn key={stat.label} delay={i * 0.08} className="text-center">
          <p className="text-4xl md:text-5xl font-bold text-primary tracking-tight">{stat.value}</p>
          <p className="mt-2 text-small text-muted-foreground font-medium uppercase tracking-wider">
            {stat.label}
          </p>
        </FadeIn>
      ))}
    </div>
  );
}
