"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Eye, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { formatPrice, cloudinaryUrl } from "@/utils";
import { cn } from "@/lib/utils";

export interface StoreProduct {
  id: string;
  name: string;
  slug: string;
  price: number;
  comparePrice?: number | null;
  images: string[];
  featured?: boolean;
  quantity?: number;
  category?: { name: string } | null;
}

interface ProductCardProps {
  product: StoreProduct;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const addToCart = useCartStore((s) => s.addItem);
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } =
    useWishlistStore();

  const price = product.price;
  const comparePrice = product.comparePrice ?? null;
  const outOfStock = product.quantity !== undefined && product.quantity <= 0;
  const inWishlist = isInWishlist(product.id);
  const imageSrc = cloudinaryUrl(
    product.images[0] ?? "/placeholder-product.jpg",
    "w_600,h_750,c_fill,q_auto,f_auto"
  );
  const discount =
    comparePrice && comparePrice > price
      ? Math.round(((comparePrice - price) / comparePrice) * 100)
      : null;

  const cartPayload = {
    productId: product.id,
    name: product.name,
    slug: product.slug,
    price,
    image: product.images[0] ?? "",
  };

  const handleAddToCart = (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (outOfStock) {
      toast.error("Out of stock");
      return;
    }
    addToCart(cartPayload);
    toast.success("Added to bag");
  };

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(product.id);
      toast.success("Removed from wishlist");
    } else {
      addToWishlist(cartPayload);
      toast.success("Saved to wishlist");
    }
  };

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, delay: index * 0.06, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="group h-full flex flex-col"
      >
        <div className="premium-card overflow-hidden h-full flex flex-col">
          <div className="relative aspect-[3/4] overflow-hidden bg-surface">
            <Link href={`/products/${product.slug}`} className="block h-full">
              <Image
                src={imageSrc}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            </Link>

            {discount && (
              <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground border-0 text-xs font-semibold px-3 py-1">
                -{discount}%
              </Badge>
            )}
            {outOfStock && (
              <div className="absolute inset-0 bg-background/70 flex items-center justify-center">
                <span className="text-small font-semibold uppercase tracking-widest">Sold out</span>
              </div>
            )}

            <button
              type="button"
              onClick={toggleWishlist}
              className={cn(
                "absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm shadow-sm transition-all duration-300 hover:scale-110",
                inWishlist && "text-primary"
              )}
              aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart className={cn("h-4 w-4", inWishlist && "fill-primary")} />
            </button>

            <div className="absolute inset-x-0 bottom-0 flex gap-2 p-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <Button
                type="button"
                size="sm"
                variant="secondary"
                className="flex-1 rounded-full bg-white/95 text-foreground hover:bg-white h-10 text-xs font-semibold"
                onClick={(e) => {
                  e.preventDefault();
                  setQuickViewOpen(true);
                }}
              >
                <Eye className="h-3.5 w-3.5 mr-1.5" />
                Quick view
              </Button>
              <Button
                type="button"
                size="sm"
                className="flex-1 rounded-full h-10 text-xs font-semibold"
                onClick={handleAddToCart}
                disabled={outOfStock}
              >
                <ShoppingBag className="h-3.5 w-3.5 mr-1.5" />
                Add to bag
              </Button>
            </div>
          </div>

          <Link href={`/products/${product.slug}`} className="flex flex-col flex-1 p-5">
            {product.category && (
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground mb-2">
                {product.category.name}
              </p>
            )}
            <h3 className="text-card-title line-clamp-2 text-foreground group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            <div className="mt-auto pt-4 flex items-baseline gap-2">
              <span className="text-lg font-bold">{formatPrice(price)}</span>
              {comparePrice && comparePrice > price && (
                <span className="text-small text-muted-foreground line-through">
                  {formatPrice(comparePrice)}
                </span>
              )}
            </div>
          </Link>
        </div>
      </motion.article>

      <Dialog open={quickViewOpen} onOpenChange={setQuickViewOpen}>
        <DialogContent className="max-w-2xl rounded-2xl p-0 overflow-hidden gap-0">
          <div className="grid sm:grid-cols-2">
            <div className="relative aspect-[3/4] bg-surface">
              <Image src={imageSrc} alt={product.name} fill className="object-cover" />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <DialogHeader>
                <DialogTitle className="text-card-title text-left">{product.name}</DialogTitle>
              </DialogHeader>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-2xl font-bold">{formatPrice(price)}</span>
                {comparePrice && comparePrice > price && (
                  <span className="text-muted-foreground line-through">{formatPrice(comparePrice)}</span>
                )}
              </div>
              <div className="mt-8 flex flex-col gap-3">
                <Button className="btn-premium h-12 w-full" onClick={handleAddToCart} disabled={outOfStock}>
                  Add to bag
                </Button>
                <Button asChild variant="outline" className="rounded-full h-12 w-full font-semibold">
                  <Link href={`/products/${product.slug}`}>View full details</Link>
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="premium-card overflow-hidden">
      <div className="aspect-[3/4] bg-muted animate-pulse" />
      <div className="p-5 space-y-3">
        <div className="h-3 w-20 bg-muted rounded animate-pulse" />
        <div className="h-5 bg-muted rounded animate-pulse" />
        <div className="h-5 w-2/3 bg-muted rounded animate-pulse" />
        <div className="h-6 w-1/4 bg-muted rounded animate-pulse pt-2" />
      </div>
    </div>
  );
}
