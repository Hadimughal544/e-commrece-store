"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Truck, Shield, Headphones } from "lucide-react";
import { Container } from "./container";
import { FadeIn } from "@/components/motion";

import { FREE_SHIPPING_LABEL } from "@/lib/constants/pakistan";

const trustBadges = [
  { icon: Truck, label: "Free Shipping", sub: `Orders over ${FREE_SHIPPING_LABEL}` },
  { icon: Shield, label: "Secure Payments", sub: "100% protected" },
  { icon: Headphones, label: "24/7 Support", sub: "Always here to help" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      <Container className="py-[60px] md:py-20 lg:py-[100px]">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <FadeIn className="max-w-xl">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-6"
            >
              Curated thrift fashion
            </motion.p>
            <h1 className="text-hero text-foreground">
              Style with
              <span className="text-primary"> intention.</span>
            </h1>
            <p className="mt-6 text-muted-foreground text-base md:text-lg leading-relaxed">
              Discover one-of-a-kind vintage and pre-loved pieces. Sustainable fashion
              that feels luxurious — without the luxury price tag.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/products" className="btn-premium h-12 px-8 text-sm">
                Shop collection
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link href="/products?sort=newest" className="btn-premium-outline h-12 px-8 text-sm">
                New arrivals
              </Link>
            </div>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-border">
              {trustBadges.map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden premium-card"
            >
              <Image
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=85"
                alt="Premium thrift fashion"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -bottom-6 -left-6 hidden md:block premium-card px-6 py-4 bg-card"
            >
              <p className="text-2xl font-bold text-primary">500+</p>
              <p className="text-small text-muted-foreground">Unique pieces</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="absolute -top-4 -right-4 hidden md:block premium-card px-5 py-3 bg-card"
            >
              <p className="text-small font-semibold">Sustainable</p>
              <p className="text-xs text-muted-foreground">Pre-loved fashion</p>
            </motion.div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
