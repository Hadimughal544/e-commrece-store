import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatPrice, getAverageRating } from "@/utils";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: unknown;
    comparePrice?: unknown | null;
    images: string[];
    featured?: boolean;
    reviews?: { rating: number }[];
    quantity?: number;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const avgRating = product.reviews ? getAverageRating(product.reviews) : 0;
  const price = Number(product.price);
  const comparePrice = product.comparePrice ? Number(product.comparePrice) : null;
  const outOfStock = product.quantity !== undefined && product.quantity <= 0;

  return (
    <Card className="group overflow-hidden border-0 shadow-sm hover:shadow-md transition-shadow">
      <Link href={`/products/${product.slug}`}>
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={product.images[0] ?? "/placeholder-product.jpg"}
            alt={product.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {product.featured && (
            <Badge className="absolute top-2 left-2">Featured</Badge>
          )}
          {outOfStock && (
            <Badge variant="destructive" className="absolute top-2 right-2">Out of Stock</Badge>
          )}
          {comparePrice && comparePrice > price && (
            <Badge variant="secondary" className="absolute bottom-2 left-2">
              {Math.round(((comparePrice - price) / comparePrice) * 100)}% OFF
            </Badge>
          )}
        </div>
        <CardContent className="p-4">
          <h3 className="font-medium line-clamp-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <div className="mt-1 flex items-center gap-1">
            {avgRating > 0 && (
              <>
                <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                <span className="text-xs text-muted-foreground">{avgRating.toFixed(1)}</span>
              </>
            )}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="font-semibold">{formatPrice(price)}</span>
            {comparePrice && comparePrice > price && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(comparePrice)}
              </span>
            )}
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}

export function ProductCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <div className="aspect-square bg-muted animate-pulse" />
      <CardContent className="p-4 space-y-2">
        <div className="h-4 bg-muted rounded animate-pulse" />
        <div className="h-4 w-1/2 bg-muted rounded animate-pulse" />
      </CardContent>
    </Card>
  );
}
