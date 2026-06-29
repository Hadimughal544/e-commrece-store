import { ProductCardSkeleton } from "@/components/products/product-card";
import { Container } from "@/components/store";

export default function ProductsLoading() {
  return (
    <Container className="py-12">
      <div className="h-10 w-48 bg-muted rounded-xl animate-pulse mb-12" />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
        {Array.from({ length: 8 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </Container>
  );
}
