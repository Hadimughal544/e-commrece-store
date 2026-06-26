import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductCard, ProductCardSkeleton } from "@/components/products/product-card";
import { ProductFilters } from "@/components/products/product-filters";
import { ProductPagination } from "@/components/products/product-pagination";
import { getProducts } from "@/services/product-service";
import { getCategories } from "@/services/category-service";
import type { ProductFilters as Filters } from "@/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse our full collection of quality products.",
};

interface ProductsPageProps {
  searchParams: Promise<Record<string, string | undefined>>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const categories = await getCategories();

  const filters: Filters = {
    category: params.category,
    search: params.search,
    sort: (params.sort as Filters["sort"]) ?? "newest",
    minPrice: params.minPrice ? Number(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
    rating: params.rating ? Number(params.rating) : undefined,
    inStock: params.inStock === "true",
    page: params.page ? Number(params.page) : 1,
  };

  const { items, total, page, totalPages } = await getProducts(filters);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          {params.search ? `Results for "${params.search}"` : "All Products"}
        </h1>
        <p className="text-muted-foreground mt-1">{total} products found</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-4">
        <aside className="lg:col-span-1">
          <ProductFilters categories={categories} />
        </aside>

        <div className="lg:col-span-3">
          <Suspense fallback={
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          }>
            {items.length > 0 ? (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                  {items.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                <ProductPagination page={page} totalPages={totalPages} />
              </>
            ) : (
              <div className="text-center py-16">
                <p className="text-muted-foreground">No products found. Try adjusting your filters.</p>
              </div>
            )}
          </Suspense>
        </div>
      </div>
    </div>
  );
}
