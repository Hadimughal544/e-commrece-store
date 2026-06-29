"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { cloudinaryUrl } from "@/utils";

interface CategoryCardProps {
  id: string;
  name: string;
  slug: string;
  image?: string | null;
  productCount: number;
  index?: number;
}

export function CategoryCard({ name, slug, image, productCount, index = 0 }: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link href={`/products?category=${slug}`} className="group block premium-card overflow-hidden">
        <div className="relative aspect-[4/5] overflow-hidden bg-surface">
          {image ? (
            <Image
              src={cloudinaryUrl(image, "w_500,h_625,c_fill,q_auto,f_auto")}
              alt={name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 20vw"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <h3 className="text-xl font-bold">{name}</h3>
            <p className="text-sm text-white/80 mt-1">{productCount} pieces</p>
            <span className="inline-flex items-center gap-1 text-sm font-semibold mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
              Explore <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
