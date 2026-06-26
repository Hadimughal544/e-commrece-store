"use client";

import { useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { ShoppingCart, Heart, Minus, Plus, ZoomIn } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { formatPrice } from "@/utils";
import { cn } from "@/lib/utils";

interface ProductDetailsProps {
  product: {
    id: string;
    name: string;
    slug: string;
    description: string;
    price: unknown;
    comparePrice?: unknown | null;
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

  const price = Number(product.price);
  const comparePrice = product.comparePrice ? Number(product.comparePrice) : null;
  const inWishlist = isInWishlist(product.id);

  const sizes = [...new Set(product.variants.map((v) => v.size).filter(Boolean))] as string[];
  const colors = [...new Set(product.variants.map((v) => v.color).filter(Boolean))] as string[];

  const handleAddToCart = () => {
    if (product.quantity <= 0) {
      toast.error("Product is out of stock");
      return;
    }
    addToCart({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      price,
      image: product.images[0] ?? "",
    }, quantity);
    toast.success("Added to cart");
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
      toast.success("Added to wishlist");
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-4">
        <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
          <Image
            src={product.images[selectedImage] ?? "/placeholder-product.jpg"}
            alt={product.name}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <Dialog>
            <DialogTrigger
              className={cn(
                buttonVariants({ size: "icon", variant: "secondary" }),
                "absolute bottom-4 right-4"
              )}
            >
              <ZoomIn className="h-4 w-4" />
              <span className="sr-only">Zoom image</span>
            </DialogTrigger>
            <DialogContent className="max-w-4xl">
              <div className="relative aspect-square">
                <Image
                  src={product.images[selectedImage] ?? "/placeholder-product.jpg"}
                  alt={product.name}
                  fill
                  className="object-contain"
                />
              </div>
            </DialogContent>
          </Dialog>
        </div>
        {product.images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-md border-2 ${
                  selectedImage === i ? "border-primary" : "border-transparent"
                }`}
              >
                <Image src={img} alt="" fill className="object-cover" sizes="80px" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <div className="mt-2 flex items-center gap-2">
            {product.avgRating > 0 && (
              <Badge variant="secondary">
                {product.avgRating.toFixed(1)} ({product.reviewCount} reviews)
              </Badge>
            )}
            {product.quantity > 0 ? (
              <Badge variant="outline" className="text-green-600">In Stock ({product.quantity})</Badge>
            ) : (
              <Badge variant="destructive">Out of Stock</Badge>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-3xl font-bold">{formatPrice(price)}</span>
          {comparePrice && comparePrice > price && (
            <span className="text-xl text-muted-foreground line-through">
              {formatPrice(comparePrice)}
            </span>
          )}
        </div>

        <p className="text-muted-foreground leading-relaxed">{product.description}</p>

        {sizes.length > 0 && (
          <div>
            <p className="mb-2 text-sm font-medium">Size</p>
            <div className="flex flex-wrap gap-2">
              {sizes.map((size) => (
                <Button
                  key={size}
                  variant={selectedSize === size ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </Button>
              ))}
            </div>
          </div>
        )}

        {colors.length > 0 && (
          <div>
            <p className="mb-2 text-sm font-medium">Color</p>
            <div className="flex flex-wrap gap-2">
              {colors.map((color) => (
                <Button
                  key={color}
                  variant={selectedColor === color ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedColor(color)}
                >
                  {color}
                </Button>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center gap-4">
          <div className="flex items-center border rounded-md">
            <Button variant="ghost" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-12 text-center">{quantity}</span>
            <Button variant="ghost" size="icon" onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <Separator />

        <div className="flex gap-3">
          <Button size="lg" className="flex-1" onClick={handleAddToCart} disabled={product.quantity <= 0}>
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
          </Button>
          <Button size="lg" variant="outline" onClick={toggleWishlist}>
            <Heart className={`h-5 w-5 ${inWishlist ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
        </div>
      </div>
    </div>
  );
}
