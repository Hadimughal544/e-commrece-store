"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterCTA() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("Thanks for subscribing!");
    setEmail("");
  };

  return (
    <section className="section-padding bg-brand/5 border-y border-brand/10">
      <div className="container-market text-center max-w-2xl">
        <h2 className="text-2xl md:text-3xl font-bold">
          Best Prices, Diverse Products, Happy Customers.
        </h2>
        <p className="mt-3 text-muted-foreground">
          Subscribe to get exclusive deals, new arrivals, and marketplace updates.
        </p>
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="h-12 rounded-full px-5 bg-background border-border/80"
          />
          <Button type="submit" className="btn-brand h-12 px-8 shrink-0">
            Subscribe Now
          </Button>
        </form>
      </div>
    </section>
  );
}
