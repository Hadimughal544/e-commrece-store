import { ProductGrid } from "@/components/products/product-grid";
import { ProductFilters } from "@/components/products/product-filters";
import { ProductPagination } from "@/components/products/product-pagination";
import { Container, PageHeader, Section } from "@/components/store";
import { getProducts } from "@/services/product-service";
import { getCategories } from "@/services/category-service";
import type { ProductFilters as Filters } from "@/types";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse our curated collection of premium thrift fashion.",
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
    <>
      <PageHeader
        title={params.search ? `"${params.search}"` : "Shop all"}
        subtitle={`${total} curated pieces`}
      />
      <Section className="!py-12 md:!py-16 lg:!py-20">
        <div className="grid gap-10 lg:grid-cols-4 lg:gap-12">
          <aside className="lg:col-span-1">
            <div className="premium-card p-6 sticky top-28">
              <ProductFilters categories={categories} />
            </div>
          </aside>
          <div className="lg:col-span-3">
            {items.length > 0 ? (
              <>
                <ProductGrid products={items} />
                <div className="mt-12">
                  <ProductPagination page={page} totalPages={totalPages} />
                </div>
              </>
            ) : (
              <div className="text-center py-24 premium-card">
                <p className="text-muted-foreground text-lg">No pieces found. Try adjusting your filters.</p>
              </div>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
