"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    quote:
      "Store has made online shopping simpler for us. Products arrived exactly as described and were well-packaged. We regularly use this platform to restock, and find it reliable every time.",
    author: "Alexander Müller",
    location: "Germany",
    title: "Excellent Quality and Fast Delivery",
  },
  {
    quote:
      "We had many questions before placing our first order, and the support team was extremely helpful. They guided us through the complete purchasing process with patience and expertise.",
    author: "Sofia Rossi",
    location: "Italy",
    title: "Great Customer Service",
  },
  {
    quote:
      "Since joining Store, we always find exactly what we need. The range keeps growing, prices are competitive, and our shopping experience has improved significantly. Highly recommended!",
    author: "Luca Novak",
    location: "Czech Republic",
    title: "Affordable Pricing",
  },
];

export function Testimonials() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];

  const prev = () => setActive((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setActive((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <section className="section-padding bg-muted/30">
      <div className="container-market max-w-4xl">
        <div className="text-center mb-10">
          <h2 className="section-title">What our customers say</h2>
        </div>
        <div className="marketplace-card p-8 md:p-12 relative">
          <Quote className="h-10 w-10 text-brand/30 absolute top-6 left-6 md:top-8 md:left-8" />
          <blockquote className="text-center pt-4">
            <p className="text-lg md:text-xl text-foreground leading-relaxed font-medium">
              &ldquo;{current.quote}&rdquo;
            </p>
            <footer className="mt-8">
              <p className="font-bold text-foreground">{current.author} — {current.location}</p>
              <p className="text-sm text-brand font-semibold mt-1">{current.title}</p>
            </footer>
          </blockquote>
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button variant="outline" size="icon" className="rounded-full" onClick={prev}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    i === active ? "w-8 bg-brand" : "w-2 bg-border hover:bg-brand/50"
                  )}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <Button variant="outline" size="icon" className="rounded-full" onClick={next}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
