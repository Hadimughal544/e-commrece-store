"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader, Section } from "@/components/store";
import { useWishlistStore } from "@/store/wishlist-store";
import { useCartStore } from "@/store/cart-store";
import { formatPrice, cloudinaryUrl } from "@/utils";
import { toast } from "sonner";

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore();
  const addToCart = useCartStore((s) => s.addItem);

  const handleAddToCart = (item: (typeof items)[0]) => {
    addToCart({
      productId: item.productId,
      name: item.name,
      slug: item.slug,
      price: item.price,
      image: item.image,
    });
    toast.success("Added to bag");
  };

  if (items.length === 0) {
    return (
      <>
        <PageHeader title="Wishlist" />
        <Section className="!py-16">
          <div className="text-center premium-card py-24">
            <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-card-title text-xl">Nothing saved yet</h2>
            <p className="text-muted-foreground mt-2">Heart the pieces you love while browsing.</p>
            <Link href="/products" className="btn-premium h-12 px-8 mt-8 inline-flex items-center text-sm">
              Explore shop <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </Section>
      </>
    );
  }

  return (
    <>
      <PageHeader title="Wishlist" subtitle={`${items.length} saved pieces`} />
      <Section className="!py-12 md:!py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item.productId} className="premium-card overflow-hidden">
              <Link href={`/products/${item.slug}`} className="relative block aspect-[3/4] bg-surface">
                <Image
                  src={cloudinaryUrl(item.image, "w_500,h_625,c_fill,q_auto,f_auto")}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
              </Link>
              <div className="p-5">
                <Link href={`/products/${item.slug}`} className="text-card-title hover:text-primary transition-colors line-clamp-2">
                  {item.name}
                </Link>
                <p className="font-bold mt-2">{formatPrice(item.price)}</p>
                <div className="flex gap-2 mt-4">
                  <Button size="sm" className="btn-premium flex-1 h-10 rounded-full text-xs" onClick={() => handleAddToCart(item)}>
                    <ShoppingBag className="mr-2 h-3.5 w-3.5" />
                    Add to bag
                  </Button>
                  <Button size="sm" variant="outline" className="rounded-full h-10 w-10 p-0" onClick={() => removeItem(item.productId)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
