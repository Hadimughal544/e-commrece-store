"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/motion";

export function NewsletterSection({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("Welcome to the list.");
    setEmail("");
  };

  return (
    <FadeIn className="max-w-2xl mx-auto text-center">
      <h2 className={cn("text-section-title", dark ? "text-background" : "text-foreground")}>
        Join the inner circle
      </h2>
      <p className={cn("mt-4 text-base md:text-lg", dark ? "text-background/70" : "text-muted-foreground")}>
        Early access to drops, styling tips, and exclusive offers — delivered weekly.
      </p>
      <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
        <Input
          type="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className={cn(
            "h-12 rounded-full px-6 border",
            dark ? "bg-white/10 border-white/20 text-background placeholder:text-background/50" : "bg-background border-border"
          )}
        />
        <Button type="submit" className="btn-premium h-12 px-8 shrink-0 text-sm">
          Subscribe
        </Button>
      </form>
    </FadeIn>
  );
}
