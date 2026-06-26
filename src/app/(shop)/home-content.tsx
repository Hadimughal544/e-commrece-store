import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/products/product-card";
import type { getFeaturedProducts, getNewArrivals, getBestSellers } from "@/services/product-service";
import type { getCategories } from "@/services/category-service";

interface HomeContentProps {
  featured: Awaited<ReturnType<typeof getFeaturedProducts>>;
  newArrivals: Awaited<ReturnType<typeof getNewArrivals>>;
  bestSellers: Awaited<ReturnType<typeof getBestSellers>>;
  categories: Awaited<ReturnType<typeof getCategories>>;
}

export default function HomeContent({
  featured,
  newArrivals,
  bestSellers,
  categories,
}: HomeContentProps) {
  return (
    <div>
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-primary/5">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Discover Your
              <span className="text-primary"> Perfect Style</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-lg">
              Shop the latest trends with premium quality products. Free shipping on orders over $50.
            </p>
            <div className="mt-8 flex gap-4">
              <Button asChild size="lg">
                <Link href="/products">
                  Shop Now <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/products?sort=newest">New Arrivals</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {categories.length > 0 && (
        <section className="container mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold mb-8">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/products?category=${category.slug}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-muted"
              >
                {category.image ? (
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5" />
                )}
                <div className="absolute inset-0 bg-black/30 flex items-end p-4">
                  <div>
                    <h3 className="text-white font-semibold">{category.name}</h3>
                    <p className="text-white/80 text-sm">{category._count.products} products</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {featured.length > 0 && (
        <section className="container mx-auto px-4 py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Featured Products</h2>
            <Button asChild variant="ghost">
              <Link href="/products?featured=true">View All</Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {newArrivals.length > 0 && (
        <section className="bg-muted/30">
          <div className="container mx-auto px-4 py-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold">New Arrivals</h2>
              <Button asChild variant="ghost">
                <Link href="/products?sort=newest">View All</Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {bestSellers.length > 0 && (
        <section className="container mx-auto px-4 py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Best Sellers</h2>
            <Button asChild variant="ghost">
              <Link href="/products">View All</Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
