"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/motion";

const testimonials = [
  {
    quote:
      "The quality exceeded my expectations. Each piece feels intentionally chosen — like shopping a boutique, not a warehouse.",
    author: "Maya Chen",
    role: "Verified buyer",
  },
  {
    quote:
      "Finally, thrift that doesn't feel thrift. The curation is impeccable and everything arrived beautifully packaged.",
    author: "James Okonkwo",
    role: "Verified buyer",
  },
  {
    quote:
      "I've built most of my wardrobe here. Sustainable, stylish, and the prices are honestly unbeatable for this level of quality.",
    author: "Sofia Laurent",
    role: "Verified buyer",
  },
];

export function TestimonialCarousel() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];

  return (
    <FadeIn>
      <div className="premium-card p-10 md:p-14 max-w-4xl mx-auto relative">
        <Quote className="h-8 w-8 text-primary/20 absolute top-8 left-8" />
        <blockquote className="text-center pt-4">
          <p className="text-lg md:text-xl text-foreground leading-relaxed font-medium max-w-2xl mx-auto">
            &ldquo;{current.quote}&rdquo;
          </p>
          <footer className="mt-8">
            <p className="font-bold">{current.author}</p>
            <p className="text-small text-muted-foreground mt-1">{current.role}</p>
          </footer>
        </blockquote>
        <div className="flex items-center justify-center gap-4 mt-10">
          <Button
            variant="outline"
            size="icon"
            className="rounded-full h-10 w-10"
            onClick={() => setActive((i) => (i === 0 ? testimonials.length - 1 : i - 1))}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === active ? "w-8 bg-primary" : "w-1.5 bg-border hover:bg-primary/40"
                )}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
          <Button
            variant="outline"
            size="icon"
            className="rounded-full h-10 w-10"
            onClick={() => setActive((i) => (i === testimonials.length - 1 ? 0 : i + 1))}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </FadeIn>
  );
}
