"use client";

import { useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { ShoppingBag, Heart, Minus, Plus, ZoomIn } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { FadeIn } from "@/components/motion";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { formatPrice, cloudinaryUrl } from "@/utils";
import { cn } from "@/lib/utils";

interface ProductDetailsProps {
  product: {
    id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    comparePrice?: number | null;
    quantity: number;
    images: string[];
    variants: { id: string; size: string | null; color: string | null; stock: number }[];
    avgRating: number;
    reviewCount: number;
  };
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const addToCart = useCartStore((s) => s.addItem);
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore();

  const price = product.price;
  const comparePrice = product.comparePrice ?? null;
  const inWishlist = isInWishlist(product.id);
  const sizes = [...new Set(product.variants.map((v) => v.size).filter(Boolean))] as string[];
  const colors = [...new Set(product.variants.map((v) => v.color).filter(Boolean))] as string[];

  const handleAddToCart = () => {
    if (product.quantity <= 0) {
      toast.error("This piece has sold out");
      return;
    }
    addToCart({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      price,
      image: product.images[0] ?? "",
    }, quantity);
    toast.success("Added to your bag");
  };

  const toggleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
      toast.success("Removed from wishlist");
    } else {
      addToWishlist({
        productId: product.id,
        name: product.name,
        slug: product.slug,
        price,
        image: product.images[0] ?? "",
      });
      toast.success("Saved to wishlist");
    }
  };

  return (
    <FadeIn>
      <div className="grid gap-10 lg:gap-16 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-surface premium-card">
            <Image
              src={cloudinaryUrl(product.images[selectedImage] ?? "/placeholder-product.jpg", "w_900,h_1125,c_fill,q_auto,f_auto")}
              alt={product.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <Dialog>
              <DialogTrigger
                className={cn(buttonVariants({ size: "icon" }), "absolute bottom-4 right-4 rounded-full bg-background/90 backdrop-blur-sm")}
              >
                <ZoomIn className="h-4 w-4" />
                <span className="sr-only">Zoom</span>
              </DialogTrigger>
              <DialogContent className="max-w-4xl rounded-2xl p-2">
                <div className="relative aspect-[3/4]">
                  <Image
                    src={cloudinaryUrl(product.images[selectedImage] ?? "", "w_1200,q_auto,f_auto")}
                    alt={product.name}
                    fill
                    className="object-contain rounded-xl"
                  />
                </div>
              </DialogContent>
            </Dialog>
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedImage(i)}
                  className={cn(
                    "relative h-20 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all",
                    selectedImage === i ? "border-primary" : "border-transparent opacity-70 hover:opacity-100"
                  )}
                >
                  <Image src={cloudinaryUrl(img, "w_160,h_200,c_fill,q_auto,f_auto")} alt="" fill className="object-cover" sizes="64px" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center space-y-8">
          <div>
            {product.avgRating > 0 && (
              <p className="text-small text-muted-foreground mb-3">
                {product.avgRating.toFixed(1)} · {product.reviewCount} reviews
              </p>
            )}
            <h1 className="text-section-title">{product.name}</h1>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-3xl font-bold">{formatPrice(price)}</span>
              {comparePrice && comparePrice > price && (
                <span className="text-xl text-muted-foreground line-through">{formatPrice(comparePrice)}</span>
              )}
            </div>
            {product.quantity > 0 ? (
              <Badge variant="outline" className="mt-4 text-primary border-primary/30">In stock</Badge>
            ) : (
              <Badge variant="destructive" className="mt-4">Sold out</Badge>
            )}
          </div>

          <p className="text-muted-foreground leading-relaxed">{product.description}</p>

          {sizes.length > 0 && (
            <div>
              <p className="text-small font-semibold uppercase tracking-wider mb-3">Size</p>
              <div className="flex flex-wrap gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "h-11 min-w-11 px-4 rounded-full border text-sm font-medium transition-all",
                      selectedSize === size
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border hover:border-foreground"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {colors.length > 0 && (
            <div>
              <p className="text-small font-semibold uppercase tracking-wider mb-3">Color</p>
              <div className="flex flex-wrap gap-2">
                {colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={cn(
                      "h-11 px-4 rounded-full border text-sm font-medium transition-all",
                      selectedColor === color
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border hover:border-foreground"
                    )}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-4">
            <p className="text-small font-semibold uppercase tracking-wider">Qty</p>
            <div className="flex items-center border border-border rounded-full">
              <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <Separator />

          <div className="flex gap-3">
            <Button
              size="lg"
              className="btn-premium flex-1 h-14 text-sm"
              onClick={handleAddToCart}
              disabled={product.quantity <= 0}
            >
              <ShoppingBag className="mr-2 h-5 w-5" />
              Add to bag
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 w-14 rounded-full shrink-0"
              onClick={toggleWishlist}
            >
              <Heart className={cn("h-5 w-5", inWishlist && "fill-primary text-primary")} />
            </Button>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}
