import Link from "next/link";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const {
    getFeaturedProducts,
    getNewArrivals,
    getBestSellers,
  } = await import("@/services/product-service");
  const { getCategories } = await import("@/services/category-service");

  let featured: Awaited<ReturnType<typeof getFeaturedProducts>> = [];
  let newArrivals: Awaited<ReturnType<typeof getNewArrivals>> = [];
  let bestSellers: Awaited<ReturnType<typeof getBestSellers>> = [];
  let categories: Awaited<ReturnType<typeof getCategories>> = [];
  let dbError = false;

  try {
    [featured, newArrivals, bestSellers, categories] = await Promise.all([
      getFeaturedProducts(8),
      getNewArrivals(8),
      getBestSellers(8),
      getCategories(),
    ]);
  } catch {
    dbError = true;
  }

  if (dbError) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Database connection failed</h1>
        <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
          Check that <code className="text-sm">DATABASE_URL</code> in your{" "}
          <code className="text-sm">.env</code> is correct. If your password contains{" "}
          <code className="text-sm">@</code>, encode it as <code className="text-sm">%40</code>.
          Then run <code className="text-sm">npm run db:push</code> and{" "}
          <code className="text-sm">npm run db:seed</code>.
        </p>
        <Button asChild className="mt-6">
          <Link href="/products">Try again</Link>
        </Button>
      </div>
    );
  }

  const { default: HomeContent } = await import("./home-content");
  return (
    <HomeContent
      featured={featured}
      newArrivals={newArrivals}
      bestSellers={bestSellers}
      categories={categories}
    />
  );
}
