import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProductDetails } from "@/components/products/product-details";
import { ProductGrid } from "@/components/products/product-grid";
import { ProductReviews } from "@/components/products/product-reviews";
import { Container, Section, SectionTitle } from "@/components/store";
import { getProductBySlug, getRelatedProducts } from "@/services/product-service";
import Link from "next/link";

export const dynamic = "force-dynamic";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Not Found" };

  return {
    title: product.name,
    description: product.description.slice(0, 160),
    openGraph: {
      title: product.name,
      description: product.description.slice(0, 160),
      images: product.images[0] ? [{ url: product.images[0] }] : [],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product.categoryId, product.id);

  return (
    <>
      <Container className="py-6">
        <nav className="text-small text-muted-foreground flex items-center gap-2">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-foreground transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-foreground truncate">{product.name}</span>
        </nav>
      </Container>

      <Section className="!pt-0 !pb-12 md:!pb-16">
        <ProductDetails
          product={{
            ...product,
            avgRating: product.avgRating,
            reviewCount: product.reviews.length,
          }}
        />
      </Section>

      <Section variant="muted" className="!py-12 md:!py-16">
        <ProductReviews
          productId={product.id}
          reviews={product.reviews}
          avgRating={product.avgRating}
        />
      </Section>

      {related.length > 0 && (
        <Section>
          <SectionTitle title="You may also like" href="/products" />
          <ProductGrid products={related} />
        </Section>
      )}
    </>
  );
}
