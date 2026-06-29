"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion";
import { useCartStore } from "@/store/cart-store";
import { formatPrice, cloudinaryUrl } from "@/utils";

export function CartContent() {
  const { items, updateQuantity, removeItem, getTotal } = useCartStore();

  if (items.length === 0) {
    return (
      <FadeIn className="flex flex-col items-center justify-center py-24 text-center premium-card">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-primary mb-6">
          <ShoppingBag className="h-9 w-9" />
        </div>
        <h2 className="text-card-title text-xl">Your bag is empty</h2>
        <p className="text-muted-foreground mt-2 max-w-sm">Discover curated pieces waiting for a new home.</p>
        <Link href="/products" className="btn-premium h-12 px-8 mt-8 inline-flex items-center text-sm">
          Continue shopping
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </FadeIn>
    );
  }

  const total = getTotal();

  return (
    <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
      <div className="lg:col-span-2 space-y-4">
        <AnimatePresence mode="popLayout">
          {items.map((item) => (
            <motion.div
              key={item.productId}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.3 }}
            >
              <div className="premium-card flex gap-5 p-5 sm:p-6">
                <Link href={`/products/${item.slug}`} className="relative h-28 w-24 sm:h-32 sm:w-28 shrink-0 overflow-hidden rounded-xl bg-surface">
                  <Image
                    src={cloudinaryUrl(item.image, "w_240,h_300,c_fill,q_auto,f_auto")}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between min-w-0">
                  <div>
                    <Link href={`/products/${item.slug}`} className="text-card-title hover:text-primary transition-colors line-clamp-2">
                      {item.name}
                    </Link>
                    <p className="text-small text-muted-foreground mt-1">{formatPrice(item.price)}</p>
                  </div>
                  <div className="flex items-center justify-between mt-4 gap-3">
                    <div className="flex items-center border border-border rounded-full">
                      <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full" onClick={() => updateQuantity(item.productId, item.quantity - 1)}>
                        <Minus className="h-3.5 w-3.5" />
                      </Button>
                      <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                      <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full" onClick={() => updateQuantity(item.productId, item.quantity + 1)}>
                        <Plus className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-bold">{formatPrice(item.price * item.quantity)}</span>
                      <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => removeItem(item.productId)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="premium-card p-6 sm:p-8 space-y-6">
          <h2 className="text-card-title text-xl">Order summary</h2>
          <div className="space-y-3 text-small">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">{formatPrice(total)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span className="text-primary font-medium">Free</span>
            </div>
          </div>
          <div className="border-t border-border pt-4 flex justify-between items-baseline">
            <span className="font-semibold">Total</span>
            <span className="text-2xl font-bold">{formatPrice(total)}</span>
          </div>
          <Link href="/checkout" className="btn-premium h-14 w-full flex items-center justify-center text-sm">
            Proceed to checkout
          </Link>
          <Link href="/products" className="block text-center text-small text-muted-foreground hover:text-primary transition-colors">
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
