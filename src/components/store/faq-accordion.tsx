"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/motion";
import { FREE_SHIPPING_LABEL } from "@/lib/constants/pakistan";

const faqs = [
  {
    q: "What makes your thrift fashion different?",
    a: "Every piece is carefully curated for quality, condition, and style. We focus on premium pre-loved fashion that feels current and intentional — not ordinary secondhand.",
  },
  {
    q: "How do I know my size will fit?",
    a: "Each product listing includes detailed measurements where available. Check the size guide on the product page, and contact our support team if you need personal sizing advice.",
  },
  {
    q: "What is your return policy?",
    a: "We offer hassle-free returns within 14 days of delivery. Items must be unworn with original tags attached. Contact support to initiate a return.",
  },
  {
    q: "How long does shipping take?",
    a: `Standard shipping takes 3–5 business days across Pakistan. Free shipping applies on orders over ${FREE_SHIPPING_LABEL}. Cash on delivery is available at checkout.`,
  },
];

export function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {faqs.map((faq, i) => (
        <FadeIn key={i} delay={i * 0.05}>
          <div className="premium-card overflow-hidden">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 p-6 text-left font-semibold hover:bg-surface/50 transition-colors"
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
            >
              <span className="text-card-title">{faq.q}</span>
              <ChevronDown
                className={cn(
                  "h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300",
                  open === i && "rotate-180"
                )}
              />
            </button>
            <div
              className={cn(
                "grid transition-all duration-300 ease-out",
                open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-6 text-muted-foreground text-small leading-relaxed border-t border-border pt-4">
                  {faq.a}
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}
