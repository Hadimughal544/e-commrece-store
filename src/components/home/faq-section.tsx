"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "What does Store offer?",
    a: "Store is a modern online marketplace where you can discover quality products from trusted vendors. Browse categories, compare prices, and order with confidence.",
  },
  {
    q: "How do I create an account?",
    a: "Click Register in the navigation bar and fill in your details. You can also sign up instantly using your Google account. It only takes a minute.",
  },
  {
    q: "What if I'm not satisfied with a product?",
    a: "We offer a hassle-free return policy. If you're not satisfied with your order, contact our support team and we'll help resolve the issue promptly.",
  },
  {
    q: "What payment options are available?",
    a: "We currently support Cash on Delivery (COD) at checkout. More payment methods including card payments will be added soon.",
  },
];

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section-padding bg-background">
      <div className="container-market max-w-3xl">
        <div className="text-center mb-10">
          <h2 className="section-title">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="marketplace-card overflow-hidden">
              <button
                className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold hover:bg-muted/30 transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
              >
                {faq.q}
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-muted-foreground transition-transform",
                    open === i && "rotate-180"
                  )}
                />
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-muted-foreground text-sm leading-relaxed border-t border-border/50 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
